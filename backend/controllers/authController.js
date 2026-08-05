const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// Register User
const register = async (req, res) => {
  const { name, mobile, email, password } = req.body;

  try {
    // Check Existing User
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    const user = await User.create({
      name,
      mobile,
      email,
      password: hashedPassword,
    });

    if (user) {
      // Generate OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      const message = `
Welcome to NexCart Shop ${name}.

Your OTP is: ${otp}

Thank You ❤️
`;

      await sendEmail(email, "Welcome to NexCart - OTP Verification", message);

      return res.status(201).json({
        message: "User registered successfully",
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    }

    return res.status(400).json({
      message: "Invalid user data",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "User not registered",
      error: error.message,
    });
  }
};

// Login User
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      return res.status(200).json({
        message: "User login successful",
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    }

    return res.status(401).json({
      message: "Invalid email or password",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "User login failed",
      error: error.message,
    });
  }
};



    const getUser = async (req, res) => {
        try {
          const user = await User.findById(req.user._id).select("-password");   
          res.status(200).json({
            message: "User fetched successfully",
            user,
          });
        } catch (error) {
          res.status(500).json({
            message: "Failed to fetch user",
          });
        }
    }
        module.exports = {
  register,
  login,getUser
};