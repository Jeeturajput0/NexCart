const express =require("express")
const protect =require("../middleware/authMiddleware");
const {admin} =require("../middleware/adminMiddleware")
const productControllers =require("../controllers/productControlles");
const multer =require('multer')
const upload = multer({dest:'uploads/'});

const router=express.Router()


router.post("/product",protect,admin,upload.single('image'),productControllers.create)
router.get("/product",protect,admin,productControllers.list)
router.post("/product/:id",protect,admin,productControllers.update)
router.delete ("/product/:id",protect,admin,productControllers.destroy)
module.exports= router
