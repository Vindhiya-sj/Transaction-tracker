const mongoose = require("mongoose");

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  isAdmin: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ["enabled", "disabled"],
    default: "enabled"
},
    
},{timestamps: true});

const User = mongoose.model("User", userSchema);

module.exports = User;