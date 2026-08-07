const { number } = require("framer-motion");
const mongoose = require("mongoose");
const varientSchmea = new mongoose.Schema({
  color: {
    type: String,
    requried: true,
  },
  price: {
    type: Number,
    requried: true,
  },
  size: {
    type: String,
    requried: true,
  },
  sku: {
    type: String,
    requried: true,
  },
  stock: {
    type: String,
  },
});
const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    require: true,
  },
  details: {
    type: String,
    requried: true,
  },
  saleprice: {
    type: Number,
    requried: true,
  },
  brand: {
    type: String,
  },
  size: {
    type: String,
    requried: true,
  },
  color: {
    type: String,
    requried: true,
  },imageUrl:{
    type:String,
    requried:true,

  },
  mrp: { type: String, requried: true },
  isActive: {
    type: Boolean,
    requried: true,
    default: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  varientes: [varientSchmea],
});
const Products = mongoose.schema("ProductSchema", Products);
module.exports = Products;
