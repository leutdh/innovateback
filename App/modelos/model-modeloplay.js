const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Modelos_play = sequelize.define(
  "Modelos_play",
  {
    // Cambiado a "Modelos"
    id_modelo_play: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    modelo_play: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "Modelos_play", // Cambiado a "Modelos"
    timestamps: true,
    freezeTableName: true, // Evita que Sequelize modifique el nombre de la tabla
  }
);

module.exports = Modelos_play;
