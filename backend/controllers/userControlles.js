const User = require("../models/user.model");

const create = async (req, res) => {
  try {
    const user = await User.create(req.body);
    return res.status(201).json({ success: true, message: "User created successfully", data: user });
  } catch (error) {
    return res.status(400).json({ success: false, message: "User creation failed", error: error.message });
  }
};

const list = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json({ success: true, message: "Users fetched successfully", data: users });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Users fetch failed", error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: "User updated successfully", data: user });
  } catch (error) {
    return res.status(400).json({ success: false, message: "User update failed", error: error.message });
  }
};

const destroy = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    return res.status(400).json({ success: false, message: "User deletion failed", error: error.message });
  }
};

module.exports = { create, list, update, destroy };
