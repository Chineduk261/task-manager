const {DataTypes}=require('sequelize')
const sequelize=require('../config/Db')

const Task=sequelize.define('Task',{
    title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  status: { type: DataTypes.ENUM('Pending', 'Completed'), defaultValue: 'Pending' },
  imageUrl: { type: DataTypes.STRING, allowNull: true },
  userId: { type: DataTypes.INTEGER, allowNull: false }
})

module.exports= Task;