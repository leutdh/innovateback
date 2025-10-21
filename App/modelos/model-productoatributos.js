const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const ProductoAtributos = sequelize.define(
  "ProductoAtributos",
  {
    id_producto_atributo: {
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
      // Almacenamos todo como texto, la interpretación depende de tipo_dato en Atributos
      // Ejemplos: "128GB", "85", "true", '["Negro", "Blanco"]'
    },
  },
  {
    tableName: "ProductoAtributos",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_product"],
      },
      {
        fields: ["id_atributo"],
      },
      {
        fields: ["id_product", "id_atributo"],
        unique: true, // Un producto no puede tener el mismo atributo dos veces
      },
    ],
  }
);

module.exports = ProductoAtributos;
