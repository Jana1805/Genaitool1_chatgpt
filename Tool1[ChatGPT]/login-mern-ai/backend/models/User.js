const mongoose = require("mongoose");

/**
 * User Schema
 * name: full name of the user
 * email: unique email for login
 * password: hashed password
 */

// Manual Improvement:2 [clear comments]
const userSchema = new mongoose.Schema(
  {
   name: {
  type: String,
  required: [true, "Name is required"], // Manual Improvements:1 [Added clear error message]
  trim: true
},
email: {
  type: String,
  required: [true, "Email is required"], // Custom error message for missing email
  unique: true,
  lowercase: true,
  match: [/\S+@\S+\.\S+/, "Please use a valid email address"]  // checks basic email structure  [Manual Improvements:3] 
},
password: {
  type: String,
  required: [true, "Password is required"],
  minlength: [8, "Password must be at least 8 characters long"]
} 
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);