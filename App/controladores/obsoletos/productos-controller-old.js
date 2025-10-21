const sequelize = require("../configuracion/database");
const cloudinary = require("../configuracion/cloudinary");
const Productos = require("../modelos/model-products");
// ⚠️ MODELOS OBSOLETOS - Ver MIGRACION_PENDIENTE.md
// const Telefonos = require("../modelos/model-telefonos");
// const Modelos = require("../modelos/model-modelos");
// const Modelos_play = require("../modelos/model-modeloplay");
// const Version_play = require("../modelos/model-versionplay");
// const Consolas = require("../modelos/model-consolas");

// ✅ NUEVOS MODELOS
const Marcas = require("../modelos/model-marcas");
const TiposProducto = require("../modelos/model-tiposproducto");
const Atributos = require("../modelos/model-atributos");
const ProductoAtributos = require("../modelos/model-productoatributos");
const Variantes = require("../modelos/model-variantes");

const Categoria = require("../modelos/model-categorias");
const Usd = require("../modelos/model-valorusd");
const Imagenes = require("../modelos/model-imagenes");
const ProductImage = require("../modelos/model-productImagenes");
const { v4: uuidv4 } = require("uuid");
const { Op } = require("sequelize");

// Helpers
const {
  getProductoCompleto,
  crearProductoConAtributos,
  actualizarAtributosProducto,
  getAtributosPorTipo,
  filtrarProductosPorAtributos,
  incrementarVistas,
} = require("../utils/product-helpers");

const CrearProducto = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      codigo,
      id_categoria,
      nombre_product,
      descripcion,
      oferta_boolean,
      precio_pesos_boolean,
      precio_usd_boolean,
      precio_usd,
      precio_pesos,
    } = req.body;

    const producto = await Productos.create(
      {
        codigo,
        id_categoria,
        nombre_product,
        descripcion,
        oferta_boolean,
        precio_pesos,
        precio_usd,
        precio_pesos_boolean,
        precio_usd_boolean,
      },
      { transaction: t }
    );

    let datosEspecificos = {};
    let modelo_telefono, garantia, almacenamiento, estado, bateria; // Declaración fuera del switch
    let modelo_play, version_play; // Declaración fuera del switch

    switch (parseInt(id_categoria)) {
      case 1:
        ({ modelo_telefono, garantia, almacenamiento, estado, bateria } =
          req.body);

        let modeloExistente = await Modelos.findOne(
          { where: { modelo_telefono } },
          { transaction: t }
        );

        datosEspecificos = {
          id_product: producto.id_product,
          id_modelo: modeloExistente.id_modelo,
          garantia,
          almacenamiento,
          estado,
          bateria,
        };
        await Telefonos.create(datosEspecificos, { transaction: t });
        break;
      case 2:
        ({ modelo_play, version_play, almacenamiento } = req.body);

        let modeloPlay = await Modelos_play.findOne(
          { where: { modelo_play } },
          { transaction: t }
        );
        let versionPlay = await Version_play.findOne(
          { where: { version_play } },
          { transaction: t }
        );
        datosEspecificos = {
          id_product: producto.id_product,
          id_modelo_play: modeloPlay.id_modelo_play,
          id_version_play: versionPlay.id_version_play,
          almacenamiento,
        };
        await Consolas.create(datosEspecificos, { transaction: t });
        break;
      default:
        break;
    } // fin switch

    // Subir imágenes a Cloudinary y guardar las URLs
    if (req.files && req.files.length > 0) {
      // Acceso correcto a los archivos con Multer
      const imagenesSubidas = [];
      const files = req.files;

      for (const file of files) {
        try {
          // Subir a Cloudinary (con Multer se usa file.buffer)
          const uniqueFilename = `producto_${uuidv4()}`;
          const result = await cloudinary.uploader.upload(
            `data:image/jpeg;base64,${file.buffer.toString("base64")}`,
            {
              folder: "innovate",
              public_id: uniqueFilename,
              resource_type: "image",
            }
          );

          imagenesSubidas.push({ url: result.secure_url });
        } catch (cloudinaryError) {
          console.error("Error al subir a Cloudinary:", cloudinaryError);
          await t.rollback();
          return res.status(500).json({
            message: "Error al subir la imagen a Cloudinary",
            error: cloudinaryError.message,
          });
        }
      }

      // Guardar las URLs en la base de datos (igual que antes)
      for (const imagenSubida of imagenesSubidas) {
        let imagenExistente = await Imagenes.findOne(
          { where: { url: imagenSubida.url } },
          { transaction: t }
        );
        if (!imagenExistente) {
          imagenExistente = await Imagenes.create(
            { url: imagenSubida.url },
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
      }
    }

    // ... (resto del código del controlador)

    await t.commit();
    res.status(201).json(producto);
  } catch (error) {
    await t.rollback();
    console.error("Error al crear producto:", error);
  }
};

const ModificarProducto = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      id_product, // El ID del producto que quieres modificar
      codigo,
      nombre_product,
      descripcion,
      oferta_boolean,
      stock_boolean,
      precio_pesos_boolean,
      precio_usd_boolean,
      precio_usd,
      precio_pesos,
    } = req.body;

    // Primero, obtenemos el producto por ID
    const producto = await Productos.findOne({
      where: { id_product },
      transaction: t,
    });
    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    // Actualizamos los datos generales del producto
    producto.codigo = codigo || producto.codigo;
    producto.nombre_product = nombre_product || producto.nombre_product;
    producto.descripcion = descripcion || producto.descripcion;
    producto.oferta_boolean =
      oferta_boolean !== undefined ? oferta_boolean : producto.oferta_boolean;
    producto.stock_boolean =
      stock_boolean !== undefined ? stock_boolean : producto.stock_boolean;
    producto.precio_pesos_boolean =
      precio_pesos_boolean !== undefined
        ? precio_pesos_boolean
        : producto.precio_pesos_boolean;
    producto.precio_usd_boolean =
      precio_usd_boolean !== undefined
        ? precio_usd_boolean
        : producto.precio_usd_boolean;
    producto.precio_pesos = precio_pesos || producto.precio_pesos;
    producto.precio_usd = precio_usd || producto.precio_usd;

    await producto.save({ transaction: t });

    await t.commit();
    res.status(200).json(producto);
  } catch (error) {
    await t.rollback();
    console.error("Error al modificar producto:", error);
    res.status(500).json({
      message: "Error al modificar el producto",
      error: error.message,
    });
  }
};

const obtenerProductos = async (req, res) => {
  try {
    const { categoria, modelo_telefono, oferta } = req.query;

    let whereClause = {};

    let includeClause = [
      {
        model: Categoria,
        as: "categoria",
      },
      {
        model: Telefonos,
        as: "telefono",
        include: [
          {
            model: Modelos,
            as: "modelo",
          },
        ],
      },
      {
        model: ProductImage,
        as: "productImages",
        include: [{ model: Imagenes, as: "imagen" }],
      },
      {
        model: Consolas,
        as: "consola",
        include: [
          { model: Modelos_play, as: "modelos_play" },
          { model: Version_play, as: "version_play" },
        ],
      },
    ];

    // Filtro por categoría
    if (categoria) {
      whereClause.id_categoria = categoria;
    }

    // Filtro por oferta
    if (oferta === "true") {
      whereClause.oferta_boolean = true;
    }

    // Filtro por modelo de teléfono
    if (modelo_telefono) {
      const modeloFormateado = modelo_telefono.replace(/-/g, " "); // Reemplaza "-" por " "

      const telefonoInclude = includeClause.find(
        (include) => include.model === Telefonos
      );

      if (telefonoInclude) {
        telefonoInclude.required = true;
        telefonoInclude.include = [
          {
            model: Modelos,
            as: "modelo",
            where: {
              modelo_telefono: { [Op.like]: `%${modeloFormateado}%` },
            },
            required: true,
          },
        ];
      }
    }

    const productos = await Productos.findAll({
      where: Object.keys(whereClause).length > 0 ? whereClause : null,
      include: includeClause,
      order: [["nombre_product", "ASC"]],
    });

    const usdInstance = await Usd.findOne({
      order: [["id_usd", "DESC"]],
      limit: 1,
    });
    const valorUsd = usdInstance ? usdInstance.valor_usd : 1;

    const productosPersonalizados = productos.map((producto) => {
      let precioEnPesos;
      if (producto.precio_pesos_boolean == true) {
        precioEnPesos = producto.precio_pesos;
      } else {
        precioEnPesos = (valorUsd + 20) * producto.precio_usd;
      }

      return {
        id: producto.id_product,
        slug: producto.slug,
        codigo: producto.codigo,
        categoria: producto.categoria ? producto.categoria.nombre : null,
        nombre: producto.nombre_product,
        descripcion: producto.descripcion,
        precioPesosBoolean: producto.precio_pesos_boolean,
        precioUsdBoolean: producto.precio_usd_boolean, 
        precioUsd: producto.precio_usd,
        precioEnPesos: precioEnPesos,
        oferta: producto.oferta_boolean,
        stock: producto.stock_boolean,
        imagenes: producto.productImages
          ? producto.productImages.map((pi) => pi.imagen.url)
          : [],
        telefono: producto.telefono
          ? {
              modelo: producto.telefono.modelo.modelo_telefono,
              garantia: producto.telefono.garantia,
              almacenamiento: producto.telefono.almacenamiento,
              estado: producto.telefono.estado,
              bateria: producto.telefono.bateria,
              color: producto.telefono.color,
            }
          : null,
        consola: producto.consola
          ? {
              modelo: producto.consola.modelos_play.modelo_play,
              version: producto.consola.version_play.version_play,
              almacenamiento: producto.consola.almacenamiento,
            }
          : null,
      };
    });

    res.json({
      status: "success",
      count: productosPersonalizados.length,
      data: productosPersonalizados,
    });
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({
      mensaje: "Error al obtener los productos",
      error: error.message,
    });
  }
};

const obtenerProductoPorSlug = async (req, res) => {
  try {
    const { slug } = req.params; // Obtén el slug de los parámetros de la ruta

    const producto = await Productos.findOne({
      where: { slug: slug }, // Busca el producto por slug
      include: [
        {
          model: Categoria,
          as: "categoria",
        },
        {
          model: Telefonos,
          as: "telefono",
          include: [
            {
              model: Modelos,
              as: "modelo",
            },
          ],
        },
        {
          model: ProductImage,
          as: "productImages",
          include: [{ model: Imagenes, as: "imagen" }],
        },
        {
          model: Consolas,
          as: "consola",
          include: [
            { model: Modelos_play, as: "modelos_play" },
            { model: Version_play, as: "version_play" },
          ],
        },
      ],
    });

    if (!producto) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }

    const usdInstance = await Usd.findOne({
      order: [["id_usd", "DESC"]],
      limit: 1,
    });
    const valorUsd = usdInstance ? usdInstance.valor_usd : 1;

    let precioPesosUsd;
    if (producto.precio_pesos > 0) {
      precioPesosUsd = producto.precio_pesos;
    } else {
      precioPesosUsd = (valorUsd + 20) * producto.precio_usd;
    }

    const productoPersonalizado = {
      id: producto.id_product,
      slug: producto.slug,
      codigo: producto.codigo,
      categoria: producto.categoria ? producto.categoria.nombre : null,
      nombre: producto.nombre_product,
      descripcion: producto.descripcion,
      precioPesosBoolean: producto.precio_pesos_boolean,
      precioUsdBoolean: producto.precio_usd_boolean,
      precioUsd: producto.precio_usd,
      precioPesosUsd: precioPesosUsd,
      oferta: producto.oferta_boolean,
      stock: producto.stock_boolean,
      imagenes: producto.productImages
        ? producto.productImages.map((pi) => ({
            id: pi.id_product_img, // Asumiendo que existe un campo id en productImages
            url: pi.imagen.url,
          }))
        : [],
      telefono: producto.telefono
        ? {
            modelo: producto.telefono.modelo.modelo_telefono,
            garantia: producto.telefono.garantia,
            almacenamiento: producto.telefono.almacenamiento,
            estado: producto.telefono.estado,
            bateria: producto.telefono.bateria,
            color: producto.telefono.color,
          }
        : null,

      consola: producto.consola
        ? {
            modelo: producto.consola.modelos_play.modelo_play,
            version: producto.consola.version_play.version_play,
            almacenamiento: producto.consola.almacenamiento,
          }
        : null,
    };

    res.json({
      status: "success",
      data: productoPersonalizado,
    });
  } catch (error) {
    console.error("Error al obtener producto por slug:", error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener el producto",
      error: error.message,
    });
  }
};

const obtenerProductoPorSlugModif = async (req, res) => {
  try {
    const { slug } = req.params; // Obtén el slug de los parámetros de la ruta

    const producto = await Productos.findOne({
      where: { slug: slug }, // Busca el producto por slug
      include: [
        {
          model: Categoria,
          as: "categoria",
        },
        {
          model: Telefonos,
          as: "telefono",
          include: [
            {
              model: Modelos,
              as: "modelo",
            },
          ],
        },
        {
          model: ProductImage,
          as: "productImages",
          include: [{ model: Imagenes, as: "imagen" }],
        },
        {
          model: Consolas,
          as: "consola",
          include: [
            { model: Modelos_play, as: "modelos_play" },
            { model: Version_play, as: "version_play" },
          ],
        },
      ],
    });

    if (!producto) {
      return res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }


    const productoPersonalizado = {
      id: producto.id_product,
      slug: producto.slug,
      codigo: producto.codigo,
      categoria: producto.categoria ? producto.categoria.nombre : null,
      nombre: producto.nombre_product,
      descripcion: producto.descripcion,
      precioPesosBoolean: producto.precio_pesos_boolean,
      precioUsdBoolean: producto.precio_usd_boolean,
      precioUsd: producto.precio_usd,
      precioPesos: producto.precio_pesos,
      oferta: producto.oferta_boolean,
      stock: producto.stock_boolean,
      imagenes: producto.productImages
        ? producto.productImages.map((pi) => ({
            id: pi.id_product_img, // Asumiendo que existe un campo id en productImages
            url: pi.imagen.url,
          }))
        : [],
      telefono: producto.telefono
        ? {
            modelo: producto.telefono.modelo.modelo_telefono,
            garantia: producto.telefono.garantia,
            almacenamiento: producto.telefono.almacenamiento,
            estado: producto.telefono.estado,
            bateria: producto.telefono.bateria,
            color: producto.telefono.color,
          }
        : null,

      consola: producto.consola
        ? {
            modelo: producto.consola.modelos_play.modelo_play,
            version: producto.consola.version_play.version_play,
            almacenamiento: producto.consola.almacenamiento,
          }
        : null,
    };

    res.json({
      status: "success",
      data: productoPersonalizado,
    });
  } catch (error) {
    console.error("Error al obtener producto por slug:", error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener el producto",
      error: error.message,
    });
  }
};


const deleteProduct = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id_product } = req.params;

    // 1. Elimina el producto (las relaciones en cascada se encargarán del resto)
    const productoEliminado = await Productos.destroy({
      where: { id_product: id_product },
      transaction: t,
    });

    if (!productoEliminado) {
      await t.rollback();
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    await t.commit();
    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    await t.rollback();
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ message: "Error al eliminar producto" });
  }
};

module.exports = {
  CrearProducto,
  obtenerProductos,
  obtenerProductoPorSlug,
  deleteProduct,
  ModificarProducto,
  obtenerProductoPorSlugModif
};
