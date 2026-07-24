import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../../config/config";
import { signInWithEmailAndPassword } from "firebase/auth";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleAdminLogin() {
    // if(email=="admin@gmail.com" && password=="123456"){
    //     localStorage.setItem("admin",true);
    //     navigate("/admin-dashboard")
    // }else{
    //     alert("Wrong Admin Details")
    // }

    const result = await signInWithEmailAndPassword(auth, email, password);

    const user = result.user;

    if (user.email === "admin@gmail.com") {
      localStorage.setItem("admin", "true");

      navigate("/admin-dashboard");
    } else {
      alert("You are not Admin");
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          admin Login
        </h1>
        <input
          value={email}
          className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:right-2 focus:ring-blue-500"
          type="email"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          value={password}
          className="w-full px-4 py-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:right-2 focus:ring-blue-500"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          className=" cursor-pointer w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
          onClick={handleAdminLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
