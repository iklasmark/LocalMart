const mongoose=require('mongoose');
require('dotenv').config();

const mongourl=process.env.MONGODB_URL

//set up mongodb connection
mongoose.connect(mongourl);

//set default object of mongodb as db
const db=mongoose.connection;

db.on("connected",()=>{
    console.log("Connected to mongodb server")
})


db.on("disconnected",()=>{
    console.log("DisConnected to mongodb server")
})


db.on("error",(err)=>{
    console.log("mongodb connection error:",err)
})

module.exports=db;