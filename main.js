
const express= require('express');
const db = require('./utils/db-connection');

const User = require('./models/user');
const Bus= require('./models/bus');
const Booking = require('./models/booking');
const Payment= require('./models/payment');

const busRoutes= require('./routes/busRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());

  app.use(busRoutes);
  app.use(userRoutes);

db.sync({force:true})
.then(()=>{

    console.log('Database is connected and tables created')

    app.listen(5000,()=>{ 
        console.log('Server is running');
    })
})
.catch(err=> console.log('Sync error:', err))