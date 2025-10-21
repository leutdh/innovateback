const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Ordenes = sequelize.define(
  "Ordenes",
  {
    id_orden: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    numero_orden: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      // Formato: ORD-20240101-0001
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Usuarios",
        key: "id_usuario",
      },
      // NULL para compras de invitados
    },
    // Información del cliente
    nombre_cliente: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    apellido_cliente: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email_cliente: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    telefono_cliente: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    // Dirección de envío
    direccion_calle: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    direccion_ciudad: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    direccion_provincia: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    direccion_codigo_postal: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    direccion_pais: {
      type: DataTypes.STRING,
      defaultValue: "Argentina",
    },
    // Totales
    subtotal_pesos: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    subtotal_usd: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    impuestos: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    costo_envio: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    descuento: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    total_pesos: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    total_usd: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    moneda_pago: {
      type: DataTypes.ENUM("pesos", "usd", "mixto"),
      defaultValue: "pesos",
    },
    // Estado de la orden
    estado: {
      type: DataTypes.ENUM(
        "pendiente",
        "confirmada",
        "procesando",
        "enviada",
        "entregada",
        "cancelada",
        "reembolsada"
      ),
      defaultValue: "pendiente",
    },
    metodo_pago: {
      type: DataTypes.STRING,
      allowNull: true,
      // "efectivo", "transferencia", "mercadopago", etc.
    },
    estado_pago: {
      type: DataTypes.ENUM("pendiente", "pagado", "rechazado", "reembolsado"),
      defaultValue: "pendiente",
    },
    // Tracking
    fecha_confirmacion: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    fecha_envio: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    fecha_entrega: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    numero_seguimiento: {
      type: DataTypes.STRING,
      allowNull: true,
      // Número de tracking del courier
    },
    // Notas
    notas_cliente: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    notas_internas: {
      type: DataTypes.TEXT,
      allowNull: true,
      // Solo visible para admins
    },
  },
  {
    tableName: "Ordenes",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["numero_orden"],
        unique: true,
      },
      {
        fields: ["id_usuario"],
      },
      {
        fields: ["estado"],
      },
      {
        fields: ["estado_pago"],
      },
      {
        fields: ["email_cliente"],
      },
    ],
  }
);

module.exports = Ordenes;
