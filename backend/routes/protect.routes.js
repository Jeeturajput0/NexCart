const express =require("express")
const protect =require("../middleware/authMiddleware");
const productControllers =require("../controllers/productControlles");
const multer =require('multer')
const upload = multer({dest:'uploads/'});

const router=express.Router()


router.post("/product",protect,upload.single('image'),productControllers.create)
router.get("/product",protect,productControllers.list)
router.post("/product/:id",protect,productControllers.update)
router.delete ("/product/:id",protect,productControllers.destroy)
module.exports= router
