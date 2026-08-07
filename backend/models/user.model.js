const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password:{
    type:String,
    required:true,

  },
  mobile:{
    type:Number, 
    unique:true,
  },role:{
    type:String,
    enum:['customer','vendor','admin'],
    default:'customer'
  },verified:{
    type:Boolean,
    default:false
  },
  otpHash: {
    type: String,
    select: false,
  },
  otpExpiresAt: {
    type: Date,
    select: false,
  }
}, { timestamps: true });
const User= mongoose.model ("User",userSchema);
module.exports=User
