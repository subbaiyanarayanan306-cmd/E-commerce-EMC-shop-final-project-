import React from "react";
import Reactdom from "react-dom/client";
import App from "./App";
import "./index.css";
import {CartProvider} from "./context/CartProvider";

const root = Reactdom.createRoot(document.getElementById("root"));
root.render(
  <>
    <CartProvider>
      <App />
    </CartProvider>
  </>,
);
