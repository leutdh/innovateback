// models/Product.js
const { DataTypes, model } = require("sequelize");
const sequelize = require("../configuracion/database");
const SequelizeSlugify = require("sequelize-slugify");
const Categorias = require("./model-categorias");
const ProductImage = require("./model-productImagenes");

const Productos = sequelize.define("Productos", {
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
  },
  id_categoria: {
    type: DataTypes.INTEGER,
    references: {
      model: "Categoria",
      key: "id_categoria",
    },
  },
  nombre_product: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.STRING,
  },
  oferta_boolean: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  stock_boolean: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  precio_pesos_boolean: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  precio_usd_boolean: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  precio_pesos: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  precio_usd: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
});
SequelizeSlugify.slugifyModel(Productos, {
  source: ["nombre_product", "codigo"],
});

module.exports = Productos;
