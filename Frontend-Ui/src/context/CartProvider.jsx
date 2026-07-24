import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { auth } from "../config/config";

const cartcontext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  const getCart = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const response = await axios.get(
        `http://localhost:5000/cart/${user.uid}`,
      );

      setCart(response.data.cart);
    } catch (error) {
      console.log(error);
    }
  };

  // GET THE PRODUCT :
  async function getProducts() {
    try {
      const response = await axios.get("http://localhost:5000/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // Load products for everyone
    getProducts();

    // Load cart only for logged-in user
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        getCart();
      } else {
        setCart([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <cartcontext.Provider
      value={{ cart, setCart, products, getProducts, getCart }}
    >
      {children}
    </cartcontext.Provider>
  );
}

export { CartProvider, cartcontext };
