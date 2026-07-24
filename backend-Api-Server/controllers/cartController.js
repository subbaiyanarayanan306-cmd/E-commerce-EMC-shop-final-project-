const Cart = require("../models/Cart");

const addToCart = async (req, res) => {
  try {
    const { userId, productId, title, image, price } = req.body;

    const existingProduct = await Cart.findOne({
      userId,
      productId,
    });

    if (existingProduct) {
      existingProduct.quantity += 1;
      await existingProduct.save();

      return res.status(200).json({
        success: true,
        message: "Quantity Updated",
        cart: existingProduct,
      });
    }

    const newCart = new Cart({
      userId,
      productId,
      title,
      image,
      price,
      quantity: 1,
    });

    await newCart.save();

    res.status(201).json({
      success: true,
      message: "Product Added To Cart",
      cart: newCart,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD THIS FUNCTION
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.find({ userId });

    res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// const Cart = require("../models/Cart");


const removeFromCart = async (req, res) => {

  try {

    const { userId, productId } = req.params;


    const deletedProduct = await Cart.findOneAndDelete({
      userId,
      productId
    });


    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found in cart"
      });
    }


    res.status(200).json({
      success: true,
      message: "Product removed successfully"
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};




module.exports = {
  addToCart,
  getCart,
  removeFromCart
};