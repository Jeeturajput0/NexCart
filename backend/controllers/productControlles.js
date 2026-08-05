const Product=require("../models/product.model")
 const create=async(req,res)=>{
    const {title,details,saleprice,brand,size,color,mrp,isActive,category,varientes}=req.body;
    try {
        const res = await Product.create({title,details,saleprice,brand,size,color,mrp,isActive,category,varientes})
        res.status(500).json({
            success:true,
            message:"Products create Sucessful",
            data:res.data
        })
    } catch (error) {
         res.status(400).json({
            success:true,
            message:"Products failed failed",
            
        })
    }
 }

  const list=async(req,res)=>{
    try {
        const res = await Product.findById().populate("category")
        res.status(500).json({
            success:true,
            message:"Products list Sucessful",
            data:res.data
        })
    } catch (error) {
         res.status(400).json({
            success:true,
            message:"Products list failed",
            
        })
    }
 }
 
  const update=async(req,res)=>{
    try {
        const res = await Product.findByIdUpdate(req.body,{mew:true})
        res.status(500).json({
            success:true,
            message:"Products edits Sucessful",
            data:res.data
        })
    } catch (error) {
         res.status(400).json({
            success:true,
            message:"Products edits failed",
            
        })
    }
 }
 
  const destory=async(req,res)=>{
    try {
        const res = await Product.findByIdDelete(req.body)
        res.status(500).json({
            success:true,
            message:"Products delete Sucessful",
            data:res.data
        })
    } catch (error) {
         res.status(400).json({
            success:true,
            message:"Products delete failed",
            
        })
    }
 }
 module.exports={create,list,update,destory}