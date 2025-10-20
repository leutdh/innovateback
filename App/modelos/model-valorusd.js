const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const usd = sequelize.define("USD", {
  id_usd: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  valor_usd: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
});

module.exports = usd;