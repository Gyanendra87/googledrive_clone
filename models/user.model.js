// schema create krte hain hme database me kya kya chahiye 
//jaise mail username pswd store krna hain
// db file sirf database ko node se connect krti hain
const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String,
    
})