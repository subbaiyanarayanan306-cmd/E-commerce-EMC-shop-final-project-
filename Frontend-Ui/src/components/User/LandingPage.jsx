import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-10 ">
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            🛍️
          </div>

          <h1 className="text-4xl font-extrabold text-gray-800 mt-6">
            Welcome
          </h1>

          <p className="text-gray-500 mt-2">
            Login or create an account to continue shopping.
          </p>
        </div>

        <div className="space-y-5">
          <Link to="/login">
            <button className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300">
              👤 User Login
            </button>
          </Link>

          <Link to="/admin-login">
            <button className="w-full py-3 rounded-xl bg-red-600 text-white font-semibold shadow-lg hover:bg-red-700 hover:scale-105 transition-all duration-300">
              🔐 Admin Login
            </button>
          </Link>

          <Link to="/signup">
            <button className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold shadow-lg hover:bg-green-700 hover:scale-105 transition-all duration-300">
              ✨ Create Account
            </button>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Shop smarter • Fast Delivery • Secure Payments
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
