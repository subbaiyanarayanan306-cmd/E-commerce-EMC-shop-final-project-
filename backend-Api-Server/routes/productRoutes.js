const express=require("express");
const router=express.Router();

const Product=require("../models/Product");
const upload = require("../middleware/upload");

// GET ALL THE PRODUCT I WRITE BELOW API :

const productController=require("../controllers/productController");
// const upload = require("../middleware/upload");

// CREATE THE PRODUCT :
router.post("/", upload.single("image"), productController.addProduct);

//READ THE PRODUCT :
router.get("/",productController.ReadProduct);

//UPDATE THE PRODUCT :
router.put("/:id",productController.updateProduct);

//DELETE THE PRODUCT :
router.delete("/:id",productController.deleteProduct);



// UPDATE THE PRODUTC :

module.exports=router;