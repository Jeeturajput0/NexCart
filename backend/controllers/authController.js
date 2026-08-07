const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, {
  expiresIn: process.env.JWT_EXPIRE || "7d",
});

const register = async (req, res) => {
  const { name, mobile, email, password, role } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();
  try {
    if (!name || !normalizedEmail || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ message: "Password must contain at least 6 characters" });
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "User already exists. Please log in instead." });

    const user = await User.create({
      name: name.trim(), mobile, email: normalizedEmail, password: await bcrypt.hash(password, 10),
      role: ["customer", "vendor"].includes(role) ? role : "customer",
    });
    return res.status(201).json({
      message: "User registered successfully", _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "User registration failed", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email?.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Invalid email or password" });
    return res.status(200).json({
      message: "User login successful", _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "User login failed", error: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return res.status(200).json({ message: "User fetched successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch user" });
  }
};

module.exports = { register, login, getUser };
