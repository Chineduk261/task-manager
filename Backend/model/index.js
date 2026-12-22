const Task=require('./Task')
const User=require('./User')




User.hasMany(Task,{foreignKey: 'userId'})
Task.belongsTo(User,{foreignKey: 'userId'})

module.exports = { User, Task };