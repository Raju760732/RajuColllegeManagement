const { DataTypes } = require('sequelize');
const sequelize = require('./config_db');

const Student = sequelize.define('Student', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  roll_no: { type: DataTypes.STRING, unique: true },
  email: { type: DataTypes.STRING, unique: true },
  course: { type: DataTypes.STRING },
  year: { type: DataTypes.INTEGER }
});

module.exports = { Student };
