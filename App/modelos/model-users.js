const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Usuarios = sequelize.define("Usuarios", {  // Cambiado a "Usuarios"
  id_user: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    
  },

}, {
  tableName: 'Usuarios',  // Cambiado a "Usuarios"
  timestamps: true,
  freezeTableName: true  // Evita que Sequelize modifique el nombre de la tabla
});

module.exports = Usuarios;