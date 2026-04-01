const{Sequelize, DataTypes} = require('sequelize')

const sequelize = require('../config/db')
const User = sequelize.define("User",{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING
    },
    password:{
        type:DataTypes.STRING
    },
    contactNumber:{
        type:DataTypes.STRING
    }
},{
    timestamps:true,
    tableName:'users'
})

module.exports = User