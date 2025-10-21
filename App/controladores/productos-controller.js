const sequelize = require("../configuracion/database");
const cloudinary = require("../configuracion/cloudinary");
const { v4: uuidv4 } = require("uuid");
const { Op } = require("sequelize");

// Modelos
const Productos = require("../modelos/model-products");
const Marcas = require("../modelos/model-marcas");
const TiposProducto = require("../modelos/model-tiposproducto");
const Atributos = require("../modelos/model-atributos");
const ProductoAtributos = require("../modelos/model-productoatributos");
const Variantes = require("../modelos/model-variantes");
const VarianteAtributos = require("../modelos/model-varianteatributos");
const Categoria = require("../modelos/model-categorias");
const Imagenes = require("../modelos/model-imagenes");
const ProductImage = require("../modelos/model-productImagenes");

// Helpers
const {
  getProductoCompleto,
  crearProductoConAtributos,
  actualizarAtributosProducto,
  incrementarVistas,
} = require("../utils/product-helpers");

// ==========================================
// CREAR PRODUCTO CON NUEVA ARQUITECTURA
// ==========================================
const CrearProducto = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      codigo,
      id_categoria,
      id_marca,
      id_tipo,
      nombre_product,
      modelo,
      descripcion,
      descripcion_corta,
      oferta_boolean,
      descuento_porcentaje,
      precio_pesos_boolean,
      precio_usd_boolean,
      precio_usd,
      precio_pesos,
      precio_original_pesos,
      precio_original_usd,
      stock_cantidad,
      stock_minimo,
      permitir_venta_sin_stock,
      condicion,
      garantia_meses,
      destacado,
      atributos, // Array: [{id_atributo, valor}]
      variantes, // Array: [{nombre, sku, precio_adicional, stock_cantidad, atributos}]
    } = req.body;

    // Validaciones básicas
    if (!codigo || !nombre_product || !id_tipo) {
      await t.rollback();
      return res.status(400).json({
        error: "Faltan campos requeridos: codigo, nombre_product, id_tipo",
      });
    }

    // Crear producto base
    const productoData = {
      codigo,
      id_categoria,
      id_marca,
      id_tipo,
      nombre_product,
      modelo,
      descripcion,
      descripcion_corta,
      oferta_boolean: oferta_boolean || false,
      descuento_porcentaje: descuento_porcentaje || 0,
      precio_pesos: precio_pesos || 0,
      precio_usd: precio_usd || 0,
      precio_pesos_boolean: precio_pesos_boolean || false,
      precio_usd_boolean: precio_usd_boolean || false,
      precio_original_pesos,
      precio_original_usd,
      stock_cantidad: stock_cantidad || 0,
      stock_minimo: stock_minimo || 5,
      permitir_venta_sin_stock: permitir_venta_sin_stock || false,
      condicion: condicion || "nuevo",
      garantia_meses: garantia_meses || 0,
      destacado: destacado || false,
      activo: true,
    };

    const producto = await Productos.create(productoData, { transaction: t });

    // Crear atributos del producto
    if (atributos && atributos.length > 0) {
      const productAtributos = atributos.map((attr) => ({
        id_product: producto.id_product,
        id_atributo: attr.id_atributo,
        valor: attr.valor,
      }));
      await ProductoAtributos.bulkCreate(productAtributos, { transaction: t });
    }

    // Crear variantes si existen
    if (variantes && variantes.length > 0) {
      for (const varianteData of variantes) {
        const { atributos: varAtributos, ...varData } = varianteData;

        const variante = await Variantes.create(
          {
            ...varData,
            id_product: producto.id_product,
          },
          { transaction: t }
        );

        // Crear atributos de la variante
        if (varAtributos && varAtributos.length > 0) {
          const varianteAtributos = varAtributos.map((attr) => ({
            id_variante: variante.id_variante,
            id_atributo: attr.id_atributo,
            valor: attr.valor,
          }));
          await VarianteAtributos.bulkCreate(varianteAtributos, {
            transaction: t,
          });
        }
      }
    }

    // Subir imágenes a Cloudinary
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          const uniqueFilename = `producto_${uuidv4()}`;
          const result = await cloudinary.uploader.upload(
            `data:image/jpeg;base64,${file.buffer.toString("base64")}`,
            {
              folder: "innovate",
              public_id: uniqueFilename,
              resource_type: "image",
            }
          );

          // Guardar imagen en BD
          let imagenExistente = await Imagenes.findOne(
            { where: { url: result.secure_url } },
            { transaction: t }
          );

          if (!imagenExistente) {
            imagenExistente = await Imagenes.create(
              { url: result.secure_url },
              { transaction: t }
            );
          }

          // Crear relación producto-imagen
          await ProductImage.create(
            {
              id_product: producto.id_product,
              id_imagenes: imagenExistente.id_imagenes,
            },
            { transaction: t }
          );
        } catch (cloudinaryError) {
          console.error("Error al subir a Cloudinary:", cloudinaryError);
          await t.rollback();
          return res.status(500).json({
            message: "Error al subir la imagen a Cloudinary",
            error: cloudinaryError.message,
          });
        }
      }
    }

    await t.commit();

    // Obtener producto completo con todas las relaciones
    const productoCompleto = await getProductoCompleto(producto.id_product);

    res.status(201).json({
      message: "Producto creado exitosamente",
      producto: productoCompleto,
    });
  } catch (error) {
    await t.rollback();
    console.error("Error al crear producto:", error);
    res.status(500).json({
      message: "Error al crear producto",
      error: error.message,
    });
  }
};

// ==========================================
// MODIFICAR/ACTUALIZAR PRODUCTO
// ==========================================
const ModificarProducto = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id } = req.params;
    const { atributos, variantes, ...productoData } = req.body;

    // Buscar producto
    const producto = await Productos.findByPk(id);
    if (!producto) {
      await t.rollback();
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    // Actualizar datos del producto
    await producto.update(productoData, { transaction: t });

    // Actualizar atributos si se enviaron
    if (atributos) {
      await actualizarAtributosProducto(id, atributos);
    }

    // Actualizar imágenes si se enviaron
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          const uniqueFilename = `producto_${uuidv4()}`;
          const result = await cloudinary.uploader.upload(
            `data:image/jpeg;base64,${file.buffer.toString("base64")}`,
            {
              folder: "innovate",
              public_id: uniqueFilename,
              resource_type: "image",
            }
          );

          let imagenExistente = await Imagenes.findOne(
            { where: { url: result.secure_url } },
            { transaction: t }
          );

          if (!imagenExistente) {
            imagenExistente = await Imagenes.create(
              { url: result.secure_url },
              { transaction: t }
            );
          }

          await ProductImage.create(
            {
              id_product: producto.id_product,
              id_imagenes: imagenExistente.id_imagenes,
            },
            { transaction: t }
          );
        } catch (cloudinaryError) {
          console.error("Error al subir a Cloudinary:", cloudinaryError);
          await t.rollback();
          return res.status(500).json({
            message: "Error al subir la imagen",
            error: cloudinaryError.message,
          });
        }
      }
    }

    await t.commit();

    // Obtener producto actualizado
    const productoActualizado = await getProductoCompleto(id);

    res.json({
      message: "Producto actualizado exitosamente",
      producto: productoActualizado,
    });
  } catch (error) {
    await t.rollback();
    console.error("Error al actualizar producto:", error);
    res.status(500).json({
      message: "Error al actualizar producto",
      error: error.message,
    });
  }
};

// ==========================================
// OBTENER TODOS LOS PRODUCTOS
// ==========================================
const obtenerProductos = async (req, res) => {
  try {
    const {
      id_categoria,
      id_marca,
      id_tipo,
      oferta,
      destacado,
      limit,
      offset,
    } = req.query;

    let where = { activo: true };

    if (id_categoria) where.id_categoria = id_categoria;
    if (id_marca) where.id_marca = id_marca;
    if (id_tipo) where.id_tipo = id_tipo;
    if (oferta) where.oferta_boolean = oferta === "true";
    if (destacado) where.destacado = destacado === "true";

    const productos = await Productos.findAll({
      where,
      include: [
        { model: Marcas, as: "marca" },
        { model: TiposProducto, as: "tipo" },
        { model: Categoria, as: "categoria" },
        {
          model: ProductoAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
        {
          model: Variantes,
          as: "variantes",
          where: { activo: true },
          required: false,
        },
        {
          model: Imagenes,
          as: "imagenes",
          through: { attributes: [] },
        },
      ],
      limit: limit ? parseInt(limit) : undefined,
      offset: offset ? parseInt(offset) : undefined,
      order: [["createdAt", "DESC"]],
    });

    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({
      message: "Error al obtener productos",
      error: error.message,
    });
  }
};

// ==========================================
// OBTENER PRODUCTO POR SLUG
// ==========================================
const obtenerProductoPorSlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const producto = await getProductoCompleto(slug);

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    // Incrementar contador de vistas
    await incrementarVistas(producto.id_product);

    res.json(producto);
  } catch (error) {
    console.error("Error al obtener producto:", error);
    res.status(500).json({
      message: "Error al obtener producto",
      error: error.message,
    });
  }
};

// ==========================================
// OBTENER PRODUCTO POR SLUG PARA MODIFICAR
// (Incluye toda la info para formularios de edición)
// ==========================================
const obtenerProductoPorSlugModif = async (req, res) => {
  try {
    const { slug } = req.params;

    const producto = await Productos.findOne({
      where: { slug },
      include: [
        { model: Marcas, as: "marca" },
        { model: TiposProducto, as: "tipo" },
        { model: Categoria, as: "categoria" },
        {
          model: ProductoAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
        {
          model: Variantes,
          as: "variantes",
          include: [
            {
              model: VarianteAtributos,
              as: "atributos",
              include: [{ model: Atributos, as: "atributo" }],
            },
          ],
        },
        {
          model: Imagenes,
          as: "imagenes",
          through: { attributes: [] },
        },
      ],
    });

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(producto);
  } catch (error) {
    console.error("Error al obtener producto para modificar:", error);
    res.status(500).json({
      message: "Error al obtener producto",
      error: error.message,
    });
  }
};

// ==========================================
// ELIMINAR PRODUCTO (SOFT DELETE)
// ==========================================
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const producto = await Productos.findByPk(id);

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    // Soft delete
    await producto.update({ activo: false });

    res.json({
      message: "Producto eliminado (desactivado) exitosamente",
    });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({
      message: "Error al eliminar producto",
      error: error.message,
    });
  }
};

// ==========================================
// BUSCAR PRODUCTOS
// ==========================================
const buscarProductos = async (req, res) => {
  try {
    const { q, id_tipo, id_marca, precio_min, precio_max } = req.query;

    let where = { activo: true };

    // Búsqueda por texto
    if (q) {
      where[Op.or] = [
        { nombre_product: { [Op.like]: `%${q}%` } },
        { descripcion: { [Op.like]: `%${q}%` } },
        { modelo: { [Op.like]: `%${q}%` } },
      ];
    }

    // Filtros
    if (id_tipo) where.id_tipo = id_tipo;
    if (id_marca) where.id_marca = id_marca;

    if (precio_min || precio_max) {
      where.precio_pesos = {};
      if (precio_min)
        where.precio_pesos[Op.gte] = parseFloat(precio_min);
      if (precio_max)
        where.precio_pesos[Op.lte] = parseFloat(precio_max);
    }

    const productos = await Productos.findAll({
      where,
      include: [
        { model: Marcas, as: "marca" },
        { model: TiposProducto, as: "tipo" },
        { model: Categoria, as: "categoria" },
        {
          model: Imagenes,
          as: "imagenes",
          through: { attributes: [] },
          limit: 1,
        },
      ],
      limit: 50,
    });

    res.json(productos);
  } catch (error) {
    console.error("Error al buscar productos:", error);
    res.status(500).json({
      message: "Error al buscar productos",
      error: error.message,
    });
  }
};

module.exports = {
  CrearProducto,
  ModificarProducto,
  obtenerProductos,
  obtenerProductoPorSlug,
  obtenerProductoPorSlugModif,
  deleteProduct,
  buscarProductos,
};
