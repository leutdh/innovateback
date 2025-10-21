const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const VarianteAtributos = sequelize.define(
  "VarianteAtributos",
  {
    id_variante_atributo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_variante: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Variantes",
        key: "id_variante",
      },
    },
    id_atributo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Atributos",
        key: "id_atributo",
      },
    },
    valor: {
      type: DataTypes.TEXT,
      allowNull: false,
      // Valor específico para esta variante
      // Ejemplo: "Negro", "128GB", etc.
    },
  },
  {
    tableName: "VarianteAtributos",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_variante"],
      },
      {
        fields: ["id_atributo"],
      },
      {
        fields: ["id_variante", "id_atributo"],
        unique: true,
      },
    ],
  }
);

module.exports = VarianteAtributos;
