/* const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");
const SequelizeSlugify = require("sequelize-slugify");

const Products = sequelize.define("Products", {
  id: {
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
    allowNull: false,
  },
  nombre_producto: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tipo_producto: {
    type: DataTypes.ENUM("telefono", "consola", "accesorio", "otro"),
    allowNull: false,
  },
  estado: {
    type: DataTypes.ENUM("Nuevo", "Usado"),
    allowNull: false,
  },
  almacenamiento: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  bateria: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: "100",
  },
  oferta: { type: DataTypes.BOOLEAN, allowNull: true, defaultValue: false },
  descripcion: {
    type: DataTypes.STRING,
  },
  especificaciones: {
    type: DataTypes.JSON, // Por ejemplo, { "procesador": "AMD", "ram": "16GB" }
    allowNull: true,
  },

  precio_venta_pesos: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  precio_venta_usd: {
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  imagenes: {
    type: DataTypes.JSON, // Guardaremos las URLs como un array de strings
    allowNull: true,
  },
});

SequelizeSlugify.slugifyModel(Products, {
  source: ["tipo_producto", "nombre_producto", "almacenamiento"],
});

module.exports = Products;
 */