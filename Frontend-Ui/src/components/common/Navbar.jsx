import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { signOut } from "firebase/auth";
import { auth } from "../../config/config";
import { useContext } from "react";
import { cartcontext } from "../../context/CartProvider";
function Navbar() {
  const navigate = useNavigate();
  const [log, setLog] = useState(false);

  // USE CONTEXT :
  const { cart } = useContext(cartcontext);

  useEffect(() => {
    auth.onAuthStateChanged(function (user) {
      if (user) {
        console.log("User Logged in");
        setLog(true);
      } else {
        console.log("User Logged out");
        setLog(false);
      }
    });
  }, []);

  useEffect(()=>{
     console.log("Navbar Cart :",cart)
  },[cart])

  function logout() {
    signOut(auth);
    navigate("/login");
  }

  const totalItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <h2 className="text-3xl font-bold text-blue-600 cursor-pointer">
          EMC Shop
        </h2>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <Link
            to="/home"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/product"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Products
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            🛒 Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          </Link>

          {/* Login / Logout */}
          {log ? (
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
