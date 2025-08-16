const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Wallet = sequelize.define("Wallet", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,

  },
  organizerUserName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  payer: { 
    type: DataTypes.STRING,
    allowNull: false
  },
  eventName: {  
    type: DataTypes.STRING,
    allowNull: false
  },
  time: { 
    type: DataTypes.TIME,  
    allowNull: false
  },
  date: { 
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  total: {  
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  timestamps: false
});

module.exports = Wallet;
