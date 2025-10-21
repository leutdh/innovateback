const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Consolas = sequelize.define(
  "Consolas",
  {
    id_consola: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_product: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Productos", // Nombre exacto de la tabla
        key: "id_product",
      },
    },
    id_modelo_play: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Modelos_play", // Actualizado para coincidir con el nuevo nombre
        key: "id_modelo_play",
      },
    },
    id_version_play: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Version_play",
        key: "id_version_play",
      },
    },
    almacenamiento: {
      type: DataTypes.STRING,
    },
  },
  { freezeTableName: true } // Evita que Sequelize modifique el nombre de la tabla
);

module.exports = Consolas;
