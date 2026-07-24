import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/User/Login";
import SignUp from "./components/User/SignUp";
import Home from "./components/User/Home";
import Navbar from "./components/common/Navbar";
import Contactus from "./pages/Contactus";
import Product from "./pages/Product";
import ProtectedRoute from "./ProtectingRoute/ProtectedRoute";
import PublicRoute from "./ProtectingRoute/PublicRoute";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import ManageProduct from "./components/admin/ManageProduct";
import AddProduct from "./components/admin/AddProduct";
import LandingPage from "./components/User/LandingPage";
import Cart from "./components/User/Cart";
import Checkout from "./pages/checkout";

const App = () => {
  return (
    <div>
      {/* <h2 className="bg-red-400">HELLOW WORLD</h2> */}
      <BrowserRouter>
        {/* <Navbar /> */}
        <Routes>
          <Route
            path="/"
            element={
              <PublicRoute>
                <LandingPage />
              </PublicRoute>
            }
          ></Route>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          ></Route>
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignUp />
              </PublicRoute>
            }
          ></Route>
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Navbar />
                <Home />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Navbar />
                <Cart/>
              </ProtectedRoute>
            }
          ></Route>
           <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Navbar />
                <Checkout/>
              </ProtectedRoute>
            }
          ></Route>

          <Route path="/product" element={<Product />}></Route>

          {/* ADMIN ROUTES: */}
          <Route path="/admin-login" element={<AdminLogin />}></Route>
          <Route path="/admin-dashboard" element={<AdminDashboard />}></Route>
          <Route
            path="/admin-manage-product"
            element={<ManageProduct />}
          ></Route>
          <Route path="/admin-add-product" element={<AddProduct />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
