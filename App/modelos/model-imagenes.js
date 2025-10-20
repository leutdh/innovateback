const { DataTypes, model } = require("sequelize");
const sequelize = require("../configuracion/database");
const ProductImage = require("./model-productImagenes");

const Imagenes = sequelize.define("Imagenes", {
  id_imagenes: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});



module.exports = Imagenes;
