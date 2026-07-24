import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useEffect, useState } from "react";


import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import SignUp from "./SignUp";
import { auth, googleprovider } from "../../config/config";

const Login = () => {
  const [Umail, setUmail] = useState("");
  const [Upass, setUpass] = useState("");
  const [error, setError] = useState("");
  const [Loading, setLoading] = useState(false);
  const [Loadingg, setLoadingg] = useState(false);

  const navigate = useNavigate();
  
  async function handleLogin() {
    setLoading(true);
    setError("");
    try {
      if (!Umail || !Upass) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }
      const UserCredential = await signInWithEmailAndPassword(
        auth,
        Umail,
        Upass,
      );

      await UserCredential.user.reload();

      if (!UserCredential.user.emailVerified) {
        await signOut(auth);
        setError("please verify your email first");
        alert("please verify your email first");
        return;
      }

      // await signInWithEmailAndPassword(auth, Umail, Upass);
      navigate("/home");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  // google authentication :
  async function handleGoogleLogin() {
    setLoadingg(true);
    setError("");
    try {
      await signInWithPopup(auth, googleprovider);
      navigate("/home");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoadingg(false);
    }
  }
  return (
    <>
      <div className="w-full max-w-md mx-auto my-50">
        <form className="bg-white shadow-2xl rounded-2xl px-8 pt-6 pb-8 mb-4">
          <p className="text-black-700 text-xl text-center font-bold mb-2">
            User Login
          </p>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="email"
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setUmail(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setUpass(e.target.value)}
            />
          </div>
          {error && (
            <label className="block text-red-500 text-sm font-bold mb-2">
              * {error}
            </label>
          )}
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white  cursor-pointer font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline "
              type="button"
              onClick={() => handleLogin()}
            >
              {Loading ? "Loading" : "Login"}
            </button>

            <button
              className="bg-orange-500 hover:bg-orange-700 text-white  cursor-pointer font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ml-2 "
              type="button"
              onClick={() => handleGoogleLogin()}
            >
              {Loadingg ? "Loading" : "Login with Google"}
            </button>
            <Link to={"/signup"} className="underline ml-3 mt-2">
              SignUp
            </Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
