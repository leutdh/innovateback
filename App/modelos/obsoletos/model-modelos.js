const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Modelo = sequelize.define("Modelos", {  // Cambiado a "Modelos"
  id_modelo: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  modelo_telefono: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'Modelos',  // Cambiado a "Modelos"
  timestamps: true,
  freezeTableName: true  // Evita que Sequelize modifique el nombre de la tabla
});

module.exports = Modelo;