const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Atributos = sequelize.define(
  "Atributos",
  {
    id_atributo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
      // Ejemplos: "Almacenamiento", "RAM", "Batería", "Procesador", "Cámara"
    },
    tipo_dato: {
      type: DataTypes.ENUM("texto", "numero", "booleano", "lista", "json"),
      allowNull: false,
      defaultValue: "texto",
      // Define cómo se almacena y valida el valor
    },
    unidad: {
      type: DataTypes.STRING,
      allowNull: true,
      // Ejemplos: "GB", "TB", "%", "pulgadas", "MP", "GHz"
    },
    id_tipo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "TiposProducto",
        key: "id_tipo",
      },
      // NULL = atributo global (aplica a todos los tipos)
      // Con valor = atributo específico de un tipo
    },
    requerido: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      // Indica si este atributo es obligatorio para el tipo de producto
    },
    mostrar_en_filtros: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      // Para mostrar en filtros de búsqueda en el frontend
    },
    orden: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      // Orden de visualización en formularios y fichas de producto
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "Atributos",
    timestamps: true,
    freezeTableName: true,
    indexes: [
      {
        fields: ["id_tipo"],
      },
      {
        fields: ["nombre", "id_tipo"],
        unique: true,
      },
    ],
  }
);

module.exports = Atributos;
