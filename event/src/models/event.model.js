const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Event = sequelize.define('events', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  eventTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  eventType: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  eventDescription: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  eventKeywords: {
    type: DataTypes.STRING, // will store comma-separated values like "music,conference"
    allowNull: false,
    get() {
      const rawValue = this.getDataValue('eventKeywords');
      return rawValue ? rawValue.split(',') : [];
    },
    set(value) {
      this.setDataValue(
        'eventKeywords',
        Array.isArray(value) ? value.join(',') : value
      );
    },
  },
  eventStartDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  eventStartTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  eventEndTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  eventLocation: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  eventCapacity: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  eventBanner: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  vipticketPrice: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  genaralticketPrice: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  eventStatus: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  },
  organizerName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

module.exports = Event;
