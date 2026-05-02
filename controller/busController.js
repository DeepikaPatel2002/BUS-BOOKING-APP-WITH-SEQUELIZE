const {Op} = require('sequelize');
const Bus = require('../models/bus');
const { error } = require('node:console');

exports.addBus=async(req,res)=>{

    try{

        const {busName,availableSeats}=req.body;
        const newBus= await Bus.create({

            busName,
            availableSeats
        });
        res.status(200).send("Bus added successfully");
    }
    catch(error){
        res.status(500).send("Failed to add bus");
    }
}

exports.getAvailableBuses=async(req,res)=>{ 

     try{

        const minSeats = req.params.seats;

        const buses= await Bus.findAll({

            where:{
                availableSeats:{
                    [Op.gt]:minSeats
                }
            }
        });
    
        res.status(200).json(buses);
     }
     catch(error){
        console.log(error);
        res.status(500).send('Failed to fetch');
     }
}