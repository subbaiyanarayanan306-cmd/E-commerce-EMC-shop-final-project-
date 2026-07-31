import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { cartcontext } from "../../context/CartProvider";
import { auth } from "../../config/config";

const Home = () => {
  const { products, getCart } = useContext(cartcontext);
  console.log("Products : ", products);

  // TO ADD THE CART :
  const addToCart = async (product) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first");
        return;
      }

      // await axios.post("http://localhost:5000/cart", {
      await axios.post(`${import.meta.env.VITE_API_URL}/cart`, {
        userId: user.uid,
        productId: product._id,
        title: product.name,
        image: product.image,
        price: product.price,
      });

      getCart();

      alert("Product Added Successfully");
    } catch (error) {
      // console.log(error);
      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);

      alert(error.response?.data?.message || "Unknown Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6"
          >
            <div className="h-48 bg-gray-200 rounded-xl mb-5 flex items-center justify-center">
              <img
                // src={product.image}
                src={`${import.meta.env.VITE_API_URL}/uploads/${product.image}`}
                alt={product.name}
                className="w-48 h-48 object-cover"
              />
            </div>

            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {product.name}
            </h2>

            <p className="text-3xl font-bold text-green-600 mb-3">
              ₹{product.price}
            </p>

            <p className="text-gray-600 mb-6">{product.description}</p>

            <button
              onClick={() => addToCart(product)}
              className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
