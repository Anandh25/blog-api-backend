const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//Generate Token Function
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};

// Register Controller
exports.register = async (req, res) => {
  try {
    //Get the user from request body
    const { name, email, password } = req.body;

    // Hashed password
    const hashedPassword = await bcrypt.hash(password, 12);

    //Create User in DB
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    //Token Generate
    const token = signToken(user._id);

    res.status(201).json({
      status: "success",
      message: "User Registered Successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1.Check email and password exist
    if (!email || !password) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide email and password",
      });
    }

    // 2. Find user in DB
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        status: "fail",
        message: "User not found",
      });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid credentials, Please provide a valid",
      });
    }

    //4. Generate token

    const token = signToken(user._id);

    res.status(200).json({
      status: "success",
      message: "Login successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: error.message,
    });
  }
};
