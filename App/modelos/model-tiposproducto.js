const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");
const SequelizeSlugify = require("sequelize-slugify");

const TiposProducto = sequelize.define(
  "TiposProducto",
  {
    id_tipo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
      },
      // Ejemplos: "Smartphone", "Consola", "Tablet", "Laptop", "Accesorio"
    },
    slug: {
      type: DataTypes.STRING,
      unique: true,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    icono: {
      type: DataTypes.STRING,
      allowNull: true,
      // Puede ser un emoji o nombre de ícono: "📱", "🎮", "💻"
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "TiposProducto",
    timestamps: true,
    freezeTableName: true,
  }
);

SequelizeSlugify.slugifyModel(TiposProducto, {
  source: ["nombre"],
});

module.exports = TiposProducto;
