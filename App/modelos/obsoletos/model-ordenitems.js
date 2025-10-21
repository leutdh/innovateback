const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const OrdenItems = sequelize.define(
  "OrdenItems",
  {
    id_orden_item: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_orden: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Ordenes",
        key: "id_orden",
      },
    },
    id_product: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Productos",
        key: "id_product",
      },
    },
    id_variante: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Variantes",
        key: "id_variante",
      },
      // NULL si el producto no tiene variantes
    },
    // Snapshot de información del producto al momento de la compra
    nombre_producto: {
      type: DataTypes.STRING,
      allowNull: false,
      // Guardamos el nombre por si el producto se elimina después
    },
    sku: {
      type: DataTypes.STRING,
      allowNull: true,
      // SKU del producto o variante
    },
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1,
      },
    },
    // Precios al momento de la compra (snapshot)
    precio_unitario_pesos: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    precio_unitario_usd: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    subtotal_pesos: {
      type: DataTypes.FLOAT,
      allowNull: false,
      // cantidad * precio_unitario_pesos
    },
    subtotal_usd: {
      type: DataTypes.FLOAT,
      allowNull: false,
      // cantidad * precio_unitario_usd
    },
    descuento_aplicado: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      // Descuento específico de este item
    },
    // Información adicional
    atributos_snapshot: {
      type: DataTypes.JSON,
      allowNull: true,
      // JSON con los atributos del producto al momento de la compra
      // Ej: { "Almacenamiento": "128GB", "Color": "Negro", "RAM": "8GB" }
    },
  },
  {
    tableName: "OrdenItems",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_orden"],
      },
      {
        fields: ["id_product"],
      },
      {
        fields: ["id_variante"],
      },
    ],
  }
);

module.exports = OrdenItems;
