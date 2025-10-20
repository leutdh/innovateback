const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");
const Productos = require("./model-products");

const Categoria = sequelize.define("Categoria", {
  id_categoria: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  descripcion: {
    type: DataTypes.STRING,
  },
});



module.exports = Categoria;
