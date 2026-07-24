import React, { useContext } from "react";
import { cartcontext } from "../context/CartProvider";
import axios from "axios";

const Checkout = () => {
  const { cart } = useContext(cartcontext);

  const totalAmount = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  //   PAYMENT HANDLER:
 const paymentHandler = async () => {
  try {
    // Create order from backend
    const response = await axios.post(
      // "http://localhost:5000/payment/create-order",
      `${import.meta.env.VITE_API_URL}/payment/create-order`,
      {
        amount: totalAmount,
      }
    );

    const order = response.data.order;

    const options = {
      key: "rzp_test_THIIyDOHmrFQuA", // <-- Replace with your Test Key ID
      amount: order.amount,
      currency: order.currency,
      name: "My E-Commerce Store",
      description: "Order Payment",
      order_id: order.id,

      handler: function (response) {
        alert("Payment Successful!");
        console.log(response);
      },

      theme: {
        color: "#000000",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();

  } catch (error) {
    console.log(error.response?.data);
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        {cart.map((item) => (
          <div key={item._id} className="flex justify-between border-b py-4">
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p>Quantity : {item.quantity}</p>
            </div>

            <p>₹{item.price}</p>
          </div>
        ))}

        <div className="mt-6">
          <h2 className="text-2xl font-bold">Total : ₹{totalAmount}</h2>

          <button
            onClick={paymentHandler}
            className="mt-5 bg-black text-white px-6 py-3 rounded-lg"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
