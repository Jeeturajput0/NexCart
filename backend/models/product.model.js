const mongoose = require("mongoose");
const varientSchmea = new mongoose.Schema({
  color: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  size: {
    type: String,
    required: true,
  },
  sku: {
    type: String,
    required: true,
  },
  stock: {
    type: String,
  },
});
const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  details: {
    type: String,
    required: true,
  },
  saleprice: {
    type: Number,
    required: true,
  },
  brand: {
    type: String,
  },
  size: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    requried: true,
  },imageUrl:{
    type:String,
    required:true,

  },
  mrp: { type: String, required: true },
  isActive: {
    type: Boolean,
    required: true,
    default: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  varientes: [varientSchmea],
});
const Products = mongoose.model("Product", ProductSchema);
module.exports = Products;
