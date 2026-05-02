
const {Sequelize,DataTypes} =require("sequelize");
const sequelize = require('../utils/db-connection');
const { type } = require("node:os");

const Payment = sequelize.define('Payment',{

    id:{
        type:DataTypes.INTEGER,
         autoIncrement:true,
         primaryKey:true
    },
   
    amount:{
        type:DataTypes.DOUBLE,
         allowNull:false
    },

    status:{
        type:DataTypes.STRING,
        defaultValue:'pending'
    }

})
 
module.exports=Payment;