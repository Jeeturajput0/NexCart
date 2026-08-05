const { Verified } = require("lucide-react");
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    requried: true,
    trim: true,
  },
  email: {
    type: String,
    requried: true,
    unique: true,
  },
  password:{
    type:String,
    requried:true,
    unique:true

  },
  mobile:{
    type:Number, 
    unique:true,
  },role:{
    type:String,
    enum:['user','admin'],
    default:'user'
  },Verified:{
    type:Boolean,
    default:false
  }
});
const User= mongoose.Schema ("User",userSchema);
module.exports=User
