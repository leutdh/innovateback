const { DataTypes, model } = require("sequelize");
const sequelize = require("../configuracion/database");
const Productos = require("./model-products");

const Ordenes = sequelize.define(
  "Ordenes",
  {
    id_orden: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_product: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Productos",
        key: "id_product",
      },
    },
    name_product: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nombreApellido: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    precioPesos: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    precioUsd: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: "Ordenes",
    timestamps: true,
    freezeTableName: true,
  }
);

module.exports = Ordenes;
