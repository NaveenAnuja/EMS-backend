const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Ticket=sequelize.define('tickets', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    fullname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phonenumber: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address:{
        type:DataTypes.STRING,
        allowNull: false
    },
    city:{
     type:DataTypes.STRING,
     allowNull:false
    },
    eventId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    eventTitle:{
        type:DataTypes.STRING,
        allowNull:false
    },
    eventStartDate:{
        type:DataTypes.STRING,
        allowNull:false
    },
    ticketType:{
        type: DataTypes.STRING,
        allowNull: false
    },
    eventPrice:{
        type: DataTypes.DOUBLE,
        allowNull: false
    },
    username:{
        type:DataTypes.STRING,
        allowNull:false
    },
    status: {
        type: DataTypes.ENUM('pending','paid','verified'),
        allowNull: false
    }
})

module.exports = Ticket;