/**
 * Helpers para trabajar con el sistema EAV de productos
 */

const Productos = require("../modelos/model-products");
const ProductoAtributos = require("../modelos/model-productoatributos");
const Atributos = require("../modelos/model-atributos");
const Variantes = require("../modelos/model-variantes");
const VarianteAtributos = require("../modelos/model-varianteatributos");
const Marcas = require("../modelos/model-marcas");
const TiposProducto = require("../modelos/model-tiposproducto");
const Categoria = require("../modelos/model-categorias");
const Imagenes = require("../modelos/model-imagenes");

/**
 * Obtiene un producto completo con todos sus atributos, variantes e imágenes
 * @param {string} slugOrId - Slug o ID del producto
 * @returns {Object} Producto completo con atributos formateados
 */
const getProductoCompleto = async (slugOrId) => {
  const where = isNaN(slugOrId)
    ? { slug: slugOrId }
    : { id_product: parseInt(slugOrId) };

  const producto = await Productos.findOne({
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
        include: [
          {
            model: VarianteAtributos,
            as: "atributos",
            include: [{ model: Atributos, as: "atributo" }],
          },
        ],
      },
      { model: Imagenes, as: "imagenes" },
    ],
  });

  if (!producto) return null;

  // Formatear atributos como objeto clave-valor
  const atributosFormateados = {};
  if (producto.atributos) {
    producto.atributos.forEach((pa) => {
      if (pa.atributo) {
        atributosFormateados[pa.atributo.nombre] = {
          valor: pa.valor,
          unidad: pa.atributo.unidad,
          tipo_dato: pa.atributo.tipo_dato,
        };
      }
    });
  }

  // Formatear variantes
  const variantesFormateadas = producto.variantes?.map((v) => {
    const varianteAtributos = {};
    v.atributos?.forEach((va) => {
      if (va.atributo) {
        varianteAtributos[va.atributo.nombre] = va.valor;
      }
    });

    return {
      id_variante: v.id_variante,
      nombre: v.nombre,
      sku: v.sku,
      precio_adicional: v.precio_adicional,
      stock_cantidad: v.stock_cantidad,
      activo: v.activo,
      imagen_url: v.imagen_url,
      atributos: varianteAtributos,
    };
  });

  return {
    ...producto.toJSON(),
    atributos: atributosFormateados,
    variantes: variantesFormateadas,
  };
};

/**
 * Crea un producto con sus atributos
 * @param {Object} productoData - Datos del producto
 * @param {Array} atributos - Array de {id_atributo, valor}
 * @param {Array} variantes - Array de variantes (opcional)
 * @returns {Object} Producto creado
 */
const crearProductoConAtributos = async (
  productoData,
  atributos = [],
  variantes = []
) => {
  const producto = await Productos.create(productoData);

  // Crear atributos
  if (atributos.length > 0) {
    const productAtributos = atributos.map((attr) => ({
      id_product: producto.id_product,
      id_atributo: attr.id_atributo,
      valor: attr.valor,
    }));
    await ProductoAtributos.bulkCreate(productAtributos);
  }

  // Crear variantes
  if (variantes.length > 0) {
    for (const varianteData of variantes) {
      const { atributos: varAtributos, ...varData } = varianteData;
      const variante = await Variantes.create({
        ...varData,
        id_product: producto.id_product,
      });

      if (varAtributos && varAtributos.length > 0) {
        const varianteAtributos = varAtributos.map((attr) => ({
          id_variante: variante.id_variante,
          id_atributo: attr.id_atributo,
          valor: attr.valor,
        }));
        await VarianteAtributos.bulkCreate(varianteAtributos);
      }
    }
  }

  return getProductoCompleto(producto.id_product);
};

/**
 * Actualiza los atributos de un producto
 * @param {number} id_product - ID del producto
 * @param {Array} atributos - Array de {id_atributo, valor}
 */
const actualizarAtributosProducto = async (id_product, atributos) => {
  // Eliminar atributos existentes
  await ProductoAtributos.destroy({ where: { id_product } });

  // Crear nuevos atributos
  if (atributos.length > 0) {
    const productAtributos = atributos.map((attr) => ({
      id_product,
      id_atributo: attr.id_atributo,
      valor: attr.valor,
    }));
    await ProductoAtributos.bulkCreate(productAtributos);
  }
};

/**
 * Obtiene todos los atributos disponibles para un tipo de producto
 * @param {number} id_tipo - ID del tipo de producto
 * @returns {Array} Atributos del tipo + atributos globales
 */
const getAtributosPorTipo = async (id_tipo) => {
  const atributos = await Atributos.findAll({
    where: {
      [require("sequelize").Op.or]: [{ id_tipo }, { id_tipo: null }],
      activo: true,
    },
    order: [["orden", "ASC"]],
  });

  return atributos;
};

/**
 * Filtra productos por atributos
 * @param {Object} filtros - { id_tipo, atributos: {nombre: valor}, precio_min, precio_max }
 * @returns {Array} Productos que cumplen los filtros
 */
const filtrarProductosPorAtributos = async (filtros = {}) => {
  const { id_tipo, atributos, precio_min, precio_max, id_marca, id_categoria } =
    filtros;

  let whereProducto = { activo: true };

  if (id_tipo) whereProducto.id_tipo = id_tipo;
  if (id_marca) whereProducto.id_marca = id_marca;
  if (id_categoria) whereProducto.id_categoria = id_categoria;

  if (precio_min || precio_max) {
    whereProducto.precio_pesos = {};
    if (precio_min) whereProducto.precio_pesos[require("sequelize").Op.gte] = precio_min;
    if (precio_max) whereProducto.precio_pesos[require("sequelize").Op.lte] = precio_max;
  }

  const productos = await Productos.findAll({
    where: whereProducto,
    include: [
      { model: Marcas, as: "marca" },
      { model: TiposProducto, as: "tipo" },
      { model: Categoria, as: "categoria" },
      {
        model: ProductoAtributos,
        as: "atributos",
        include: [{ model: Atributos, as: "atributo" }],
      },
      { model: Imagenes, as: "imagenes", limit: 1 },
    ],
  });

  // Filtrar por atributos si se especificaron
  if (atributos && Object.keys(atributos).length > 0) {
    return productos.filter((producto) => {
      return Object.entries(atributos).every(([nombreAtributo, valorBuscado]) => {
        const atributo = producto.atributos.find(
          (pa) => pa.atributo?.nombre === nombreAtributo
        );
        return atributo && atributo.valor === valorBuscado;
      });
    });
  }

  return productos;
};

/**
 * Obtiene productos destacados
 * @param {number} limit - Cantidad máxima de productos
 * @returns {Array} Productos destacados
 */
const getProductosDestacados = async (limit = 10) => {
  return await Productos.findAll({
    where: { destacado: true, activo: true },
    include: [
      { model: Marcas, as: "marca" },
      { model: TiposProducto, as: "tipo" },
      { model: Imagenes, as: "imagenes", limit: 1 },
    ],
    limit,
    order: [["ventas", "DESC"]],
  });
};

/**
 * Obtiene productos en oferta
 * @param {number} limit - Cantidad máxima de productos
 * @returns {Array} Productos en oferta
 */
const getProductosEnOferta = async (limit = 10) => {
  return await Productos.findAll({
    where: { oferta_boolean: true, activo: true },
    include: [
      { model: Marcas, as: "marca" },
      { model: TiposProducto, as: "tipo" },
      { model: Imagenes, as: "imagenes", limit: 1 },
    ],
    limit,
    order: [["descuento_porcentaje", "DESC"]],
  });
};

/**
 * Incrementa el contador de vistas de un producto
 * @param {number} id_product - ID del producto
 */
const incrementarVistas = async (id_product) => {
  await Productos.increment("vistas", { where: { id_product } });
};

/**
 * Verifica disponibilidad de stock
 * @param {number} id_product - ID del producto
 * @param {number} id_variante - ID de la variante (opcional)
 * @param {number} cantidad - Cantidad solicitada
 * @returns {Object} { disponible: boolean, stockActual: number }
 */
const verificarStock = async (id_product, id_variante = null, cantidad = 1) => {
  if (id_variante) {
    const variante = await Variantes.findByPk(id_variante);
    if (!variante) return { disponible: false, stockActual: 0 };
    return {
      disponible: variante.stock_cantidad >= cantidad,
      stockActual: variante.stock_cantidad,
    };
  } else {
    const producto = await Productos.findByPk(id_product);
    if (!producto) return { disponible: false, stockActual: 0 };
    return {
      disponible:
        producto.stock_cantidad >= cantidad ||
        producto.permitir_venta_sin_stock,
      stockActual: producto.stock_cantidad,
    };
  }
};

module.exports = {
  getProductoCompleto,
  crearProductoConAtributos,
  actualizarAtributosProducto,
  getAtributosPorTipo,
  filtrarProductosPorAtributos,
  getProductosDestacados,
  getProductosEnOferta,
  incrementarVistas,
  verificarStock,
};
