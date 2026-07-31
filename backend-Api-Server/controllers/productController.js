const Product = require("../models/Product");


// READ THE PRODUCT

const ReadProduct = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json(error);
  }
}

// CREATE THE PRODUCT :
const addProduct = async (req, res) => {
  try {
    const product = new Product({
      ...req.body,
      image: req.file ? req.file.filename : "",

    });

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json(error);
  }
};

// UPDATE THE PRODUCT :

const updateProduct = async (req, res) => {
  try {
    const updateProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updateProduct);
  } catch (error) {
    res.status(500).json(error);
  }
}

// DELETE THE PRODUCT :

const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json(error);
  }
}

module.exports = {
  addProduct,
  ReadProduct,
  updateProduct,
  deleteProduct
};