const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/**
 * Generate JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

/**
 * @desc Register new user
 * @route POST /api/auth/register
 */
exports.registerUser = async (req, res, next) => {
  try {
    console.log("Register request body:", req.body);

    const { name, email, password } = req.body;

    /**
 * Basic validation – ensure name, email, and password are provided
 * and not empty strings or whitespace-only values.
 * This prevents users from submitting blank or invalid fields.
 */

    /**Basic validation 
    *if (!name || !email || !password) {
    *  return res.status(400).json({ success: false, message: "Fields cannot be empty" });
    *
    */

    // Improved Validation: Check for missing fields and also ensure they are not just whitespace [Manual Improvements:5]


    if (!name || !email || !password || !name.trim() || !email.trim() || !password.trim()) {
      return res.status(400).json({ success: false, message: "Name, email, and password are required and cannot be empty" });
    }



    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: "User with this email already exists" }); //Manual Improvements:2 [Better error message]
    }

    // Password Validation [Manual Improvements:1]
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}/.test(password)) {
  return res.status(400).json({
    success: false,
    message: "Password must be at least 8 chars, include uppercase, lowercase, number, and special char"
  });
}

    // Hash password (FIXED: use correct variable)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Login user
 * @route POST /api/auth/login
 */
exports.loginUser = async (req, res, next) => {
  try {
    console.log("Login request body:", req.body);

    const { email, password } = req.body;

    if (!email || !password || !email.trim() || !password.trim()) {
     return res.status(400).json({ success: false, message: "Email and password are required and cannot be empty" });
   }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "No user found with this email" }); //Manual Improvements:3 [Better error message] Previous: "Invalid credentials"
    }

    // Compare password (FIXED: use user.password)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Incorrect password" });//Manual Improvements:4 [Better error message] Previous: "Invalid credentials"
    }

    res.json({
      success: true,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error); // FIXED: use correct variable
  }
};