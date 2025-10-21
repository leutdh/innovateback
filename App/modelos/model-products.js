// models/Product.js
const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");
const SequelizeSlugify = require("sequelize-slugify");

const Productos = sequelize.define(
  "Productos",
  {
    id_product: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    slug: {
      type: DataTypes.STRING,
      unique: true,
    },
    codigo: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    // Relaciones con nuevas tablas
    id_categoria: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Categoria",
        key: "id_categoria",
      },
    },
    id_marca: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Marcas",
        key: "id_marca",
      },
    },
    id_tipo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "TiposProducto",
        key: "id_tipo",
      },
    },
    // Información básica del producto
    nombre_product: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    modelo: {
      type: DataTypes.STRING,
      allowNull: true,
      // Ejemplo: "iPhone 15 Pro Max", "PlayStation 5 Digital Edition"
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    descripcion_corta: {
      type: DataTypes.STRING(500),
      allowNull: true,
      // Para listados y cards
    },
    // Sistema de precios
    precio_pesos: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    precio_usd: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    precio_pesos_boolean: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    precio_usd_boolean: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Ofertas y descuentos
    oferta_boolean: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    descuento_porcentaje: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 100,
      },
    },
    precio_original_pesos: {
      type: DataTypes.FLOAT,
      allowNull: true,
      // Precio antes del descuento
    },
    precio_original_usd: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    // Stock mejorado
    stock_cantidad: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    stock_minimo: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
      // Alerta cuando el stock cae por debajo de este número
    },
    permitir_venta_sin_stock: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      // Pre-órdenes
    },
    // Estados
    condicion: {
      type: DataTypes.ENUM("nuevo", "usado", "reacondicionado"),
      defaultValue: "nuevo",
    },
    garantia_meses: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      // Meses de garantía
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      // Soft delete
    },
    destacado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      // Para mostrar en home/destacados
    },
    // SEO
    meta_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    meta_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    meta_keywords: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    // Métricas
    vistas: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    ventas: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "Productos",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_categoria"],
      },
      {
        fields: ["id_marca"],
      },
      {
        fields: ["id_tipo"],
      },
      {
        fields: ["codigo"],
        unique: true,
      },
      {
        fields: ["slug"],
        unique: true,
      },
      {
        fields: ["activo"],
      },
      {
        fields: ["oferta_boolean"],
      },
      {
        fields: ["destacado"],
      },
    ],
  }
);

SequelizeSlugify.slugifyModel(Productos, {
  source: ["nombre_product", "codigo"],
});

module.exports = Productos;
