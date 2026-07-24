import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import React, { useEffect, useState } from "react";
import { auth } from "../../config/config";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [Uname, setUname] = useState("");
  const [Umail, setUmail] = useState("");
  const [Upass, setUpass] = useState("");
  const [phone, setphone] = useState("");
  const [Cpass, setconpass] = useState("");
  const [error, setError] = useState("");
  const [Loading, setLoading] = useState(false);

  const navigate = useNavigate();

  //  TO VERIFY TH EMAIL:

  async function handleSignUp() {
    setLoading(true);
    setError("");

    if (!Umail || !Uname || !phone|| !Upass || !Cpass) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (Upass !== Cpass) {
      setError("Password and Confirm Password did not match.");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        Umail,
        Upass,
      );
      await signOut(auth);

      await sendEmailVerification(userCredential.user);
      alert("Verification email sent, Please check your inbox .");
      //  createUserWithEmailAndPassword(auth,Umail,Upass);
      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="w-full max-w-md mx-auto">
      <form className="bg-white rounded px-8 pt-6 pb-8 mb-4 shadow-2xl rounded-3xl mt-30">
        <p className="text-black-700 text-xl text-center font-bold mb-2">
          User Sign Up
        </p>
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="name"
          >
            <span className="ml-1">Name</span>
            <span className="text-red-500"> *</span>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="name"
            type="text"
            value={Uname}
            placeholder="Enter your name"
            onChange={(e) => setUname(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="email"
          >
            <span className="ml-1">Email</span>
            <span className="text-red-500"> *</span>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="email"
            type="email"
            value={Umail}
            placeholder="Enter your email"
            onChange={(event) => setUmail(event.target.value)}
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="phone"
          >
            <span className="ml-1">Phone Number</span>
            <span className="text-red-500"> *</span>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="phone_number"
            type="tel"
            value={phone}
            placeholder="Enter your phone number"
            onChange={(event) => setphone(event.target.value)}
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="password"
          >
            <span className="ml-1">Password</span>
            <span className="text-red-500"> *</span>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="password"
            type="password"
            value={Upass}
            placeholder="Enter your password"
            onChange={(event) => setUpass(event.target.value)}
          />
        </div>
        <div className="mb-6">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="confirmPassword"
          >
            <span className="ml-1">Confirm Password</span>
            <span className="text-red-500"> *</span>
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="address"
            type="password"
            value={Cpass}
            placeholder="Confirm Password"
            onChange={(event) => setconpass(event.target.value)}
          />
        </div>
        {error && <p className="block text-red-500 text-sm mb-2">* {error}</p>}
        <div className="flex items-center justify-center">
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline "
            type="button"
            onClick={() => handleSignUp()}
          >
            {Loading ? "Loading" : "Sign Up"}
          </button>
          <Link to={"/"} className="underline ml-3 mt-2">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
