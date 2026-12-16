
import { BrowserRouter, Route, Routes } from "react-router-dom";

// User components
import Login from "./components/User/Login";
import SignUp from "./components/User/SignUp";
import Home from "./components/User/Home";
import LandingPage from "./components/User/LandingPage";
import Cart from "./components/User/Cart";

// Common components
import UserLayout from "./components/common/UserLayout";

// Pages
import Product from "./pages/Product";
import Checkout from "./pages/checkout";

// Route protection
import ProtectedRoute from "./ProtectingRoute/ProtectedRoute";
import PublicRoute from "./ProtectingRoute/PublicRoute";

// Admin components
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import ManageProduct from "./components/admin/ManageProduct";
import AddProduct from "./components/admin/AddProduct";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}

        <Route
          path="/"
          element={
            <PublicRoute>
              <LandingPage />
            </PublicRoute>
          }
        />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <SignUp />
            </PublicRoute>
          }
        />


        {/* USER PROTECTED ROUTES */}

        <Route
          element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }
        >

          <Route path="/home" element={<Home />} />

          <Route path="/product" element={<Product />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

        </Route>


        {/* ADMIN LOGIN */}

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />


        {/* ADMIN PROTECTED ROUTES */}

        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-manage-product"
          element={
            <ProtectedRoute>
              <ManageProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
