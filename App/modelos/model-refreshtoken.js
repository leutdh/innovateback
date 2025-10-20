const { DataTypes } = require("sequelize");
const sequelize = require("../configuracion/database");

const RefreshToken = sequelize.define("RefreshToken", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = RefreshToken;
