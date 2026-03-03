const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: String,
  name:String,
  age:Number,
  email:String,
  password:String,
  cart :[
    {
      type : mongoose.Schema.Types.ObjectId,
      ref : "song",
    }
  ]
});

module.exports = mongoose.model('user', userSchema);