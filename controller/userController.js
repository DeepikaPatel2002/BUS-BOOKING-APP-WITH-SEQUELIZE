

const User = require('../models/user');

exports.addUser= async(req,res)=>{

    try{

        const {name,email}=req.body;
        const data = await User.create({
            name:name,
            email:email
        });

        res.status(200).send("new user added successfully");
    }
    catch(err){
        res.status(500).send("Failed to add new user")
    }
}

exports.getUsers=async(req,res)=>{

       try{

         const users = await User.findAll();

         res.status(200).send('User fetched successfully');
       }
       catch(err){
        res.status(500).send("Failed to fetch a user");
       }
}