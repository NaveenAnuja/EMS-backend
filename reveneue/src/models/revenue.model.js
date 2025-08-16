const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Revenue = sequelize.define("Revenue", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  OrganizerUserName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  // eventName: {
  //   type: DataTypes.STRING,
  //   allowNull: false,
  // },
  // ticketPrice: {
  //   type: DataTypes.FLOAT,
  //   allowNull: false,
  // },
  organizerEmail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  revenue: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  soldTicketCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  gettingPercentage: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      min: 0,
      max: 20,
    },
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});

module.exports = Revenue;
