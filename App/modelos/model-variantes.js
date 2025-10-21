const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Variantes = sequelize.define(
  "Variantes",
  {
    id_variante: {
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
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      // Ejemplo: "128GB Negro", "256GB Blanco", "1TB Digital Edition"
    },
    sku: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      // Código único de la variante para inventario
    },
    precio_adicional: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
      },
      // Diferencia de precio respecto al producto base
      // Si es 0, usa el precio base del producto
    },
    stock_cantidad: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    imagen_url: {
      type: DataTypes.STRING,
      allowNull: true,
      // URL de imagen específica de esta variante (ej: color diferente)
    },
  },
  {
    tableName: "Variantes",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_product"],
      },
      {
        fields: ["sku"],
        unique: true,
      },
    ],
  }
);

module.exports = Variantes;
