const Product = require("../models/product.model");

const create = async (req, res) => {
  try {
    const { title, details, saleprice, brand, size, color, mrp, isActive, category, varientes } = req.body;
    let imageUrl = req.body.imageUrl || "";

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const product = await Product.create({
      title, details, saleprice, brand, size, color, mrp, imageUrl, isActive, category, varientes,
    });

    return res.status(201).json({ success: true, message: "Product created successfully", data: product });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Product creation failed", error: error.message });
  }
};

const list = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    return res.status(200).json({ success: true, message: "Products fetched successfully", data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Products fetch failed", error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.imageUrl = `/uploads/${req.file.filename}`;
    const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, message: "Product updated successfully", data: product });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Product update failed", error: error.message });
  }
};

const destroy = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    return res.status(200).json({ success: true, message: "Product deleted successfully", data: product });
  } catch (error) {
    return res.status(400).json({ success: false, message: "Product deletion failed", error: error.message });
  }
};

module.exports = { create, list, update, destroy };
