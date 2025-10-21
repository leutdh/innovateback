const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const Telefonos = sequelize.define("Telefonos", {
  id_telefono: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  id_product: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Productos',  // Nombre exacto de la tabla
      key: 'id_product'
    }
  },
  id_modelo: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Modelos',  // Actualizado para coincidir con el nuevo nombre
      key: 'id_modelo'
    }
  },
  garantia: {
    type: DataTypes.STRING,
  },
  almacenamiento: {
    type: DataTypes.STRING,
  },
  estado: {
    type: DataTypes.ENUM("Nuevo", "Usado"),
    allowNull: false,
  },
  bateria: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 100
  },
  
}, {
  freezeTableName: true  // Evita que Sequelize modifique el nombre de la tabla
});

module.exports = Telefonos;