const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

const OTP_EXPIRY_MINUTES = 10;

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, {
  expiresIn: process.env.JWT_EXPIRE || "7d",
});

const createOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const sendVerificationOtp = async (user) => {
  const otp = createOtp();
  user.otpHash = await bcrypt.hash(otp, 10);
  user.otpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
  await user.save();

  await sendEmail(
    user.email,
    "NexCart email verification OTP",
    `Hello ${user.name},\n\nYour NexCart verification OTP is: ${otp}\n\nIt expires in ${OTP_EXPIRY_MINUTES} minutes. Do not share this code with anyone.`,
  );
};

const register = async (req, res) => {
  const { name, mobile, email, password, role } = req.body;
  const normalizedEmail = email?.trim().toLowerCase();

  try {
    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must contain at least 6 characters" });
    }
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ message: "User already exists. Please log in instead." });
    }

    const user = await User.create({
      name: name.trim(), mobile, email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      role: ["customer", "vendor"].includes(role) ? role : "customer",
    });

    try {
      await sendVerificationOtp(user);
    } catch (emailError) {
      await User.findByIdAndDelete(user._id);
      throw emailError;
    }

    return res.status(201).json({
      message: "Registration successful. An OTP has been sent to your email.",
      email: user.email,
      requiresOtpVerification: true,
    });
  } catch (error) {
    return res.status(500).json({ message: "User registration failed", error: error.message });
  }
};

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  try {
    if (!email || !otp || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: "A valid email and 6-digit OTP are required" });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+otpHash +otpExpiresAt");
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.verified) return res.status(400).json({ message: "Email is already verified" });
    if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt < new Date()) {
      return res.status(400).json({ message: "OTP has expired. Request a new OTP." });
    }
    if (!(await bcrypt.compare(otp, user.otpHash))) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.verified = true;
    user.otpHash = undefined;
    user.otpExpiresAt = undefined;
    await user.save();
    return res.status(200).json({
      message: "Email verified successfully",
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "OTP verification failed", error: error.message });
  }
};

const resendOtp = async (req, res) => {
  const { email } = req.body;
  try {
    if (!email) return res.status(400).json({ message: "Email is required" });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+otpHash +otpExpiresAt");
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.verified) return res.status(400).json({ message: "Email is already verified" });
    await sendVerificationOtp(user);
    return res.status(200).json({ message: "A new OTP has been sent to your email", email: user.email });
  } catch (error) {
    return res.status(500).json({ message: "OTP resend failed", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email?.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (!user.verified) {
      return res.status(403).json({ message: "Verify your email with OTP before logging in", requiresOtpVerification: true, email: user.email });
    }
    return res.status(200).json({
      message: "User login successful", _id: user._id, name: user.name, email: user.email, role: user.role, token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "User login failed", error: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password -otpHash -otpExpiresAt");
    return res.status(200).json({ message: "User fetched successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch user" });
  }
};

module.exports = { register, verifyOtp, resendOtp, login, getUser };
