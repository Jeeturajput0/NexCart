const express =require("express")
const protect =require("../middleware/authMiddleware");
const productControllers =require("../controllers/productControlles");
const upload = require("../config/multer");

const router=express.Router()


router.post("/product",protect,upload.single('image'),productControllers.create)
router.get("/product",protect,productControllers.list)
router.post("/product/:id",protect,upload.single('image'),productControllers.update)
router.delete ("/product/:id",protect,productControllers.destroy)
module.exports= router
