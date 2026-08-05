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
  },
});
const User= mongoose.Schema ("User",userSchema);
module.exports=User
