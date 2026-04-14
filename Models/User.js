const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
     name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    role:{
        type:String,
        enum:['user','owner'],
        required:true
    },
    mobile:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})





//create User model

const User = mongoose.model('User', userSchema);
module.exports = User