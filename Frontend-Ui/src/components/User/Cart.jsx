import React, { useContext, useEffect } from "react";
import { cartcontext } from "../../context/CartProvider";
import { auth } from "../../config/config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, getCart } = useContext(cartcontext);
  console.log(cart);

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Cart Page:", cart);
  }, [cart]);

  const removeProduct = async (productId) => {
    const user = auth.currentUser;

    // await axios.delete(`http://localhost:5000/cart/${user.uid}/${productId}`);
    await axios.delete(`${import.meta.env.VITE_API_URL}/cart/${user.uid}/${productId}`);

    getCart();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2 className="text-center text-gray-500 text-xl">
          Your Cart is Empty
        </h2>
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">
          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-2xl font-semibold">{item.title}</h2>

                <p className="text-green-600 font-bold text-lg">
                  ₹{item.price}
                </p>

                <p className="text-gray-500">{item.description}</p>
              </div>

              <button
                onClick={() => removeProduct(item.productId)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>

              <button
                onClick={() => navigate("/checkout")}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
              >
                Checkout
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
