const { DataTypes, model } = require("sequelize");
const Productos = require("./model-products");
const Imagenes = require("./model-imagenes");
const sequelize = require("../configuracion/database");

const ProductImage = sequelize.define("ProductImages", {
  id_product_img: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  id_product: {
    type: DataTypes.INTEGER,
    references: {
      model: "Productos",
      key: "id_product",
    },
  },
  id_imagenes: {
    type: DataTypes.INTEGER,
    references: {
      model: "Imagenes",
      key: "id_imagenes",
    },
  },
});

module.exports = ProductImage;
