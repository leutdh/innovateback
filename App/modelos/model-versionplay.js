const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Version_play = sequelize.define("Version_play", {  // Cambiado a "Modelos"
    id_version_play: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  version_play: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'Version_play',  // Cambiado a "Modelos"
  timestamps: true,
  freezeTableName: true  // Evita que Sequelize modifique el nombre de la tabla
});

module.exports = Version_play;