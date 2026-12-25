// import React from 'react'

// const SignIn = () => {
//   return (
//     <div>SignIn</div>
//   )
// }

// export default SignIn

import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import { Link } from "react-router-dom";
import axios from "axios";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${"http://localhost:8000"}/api/auth/signin`,
        { email, password }, { withCredential: true });
      
      console.log(result)
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side */}
        <div className="bg-[#f97316] text-white p-10 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-extrabold">
              Foodie<span className="text-yellow-200">.</span>
            </h1>

            <p className="mt-3 text-orange-100">Fresh food, happy mood!</p>
          </div>

          <div className="my-12 text-center">
            <div className="text-9xl mb-6">🍕</div>

            <h2 className="text-4xl font-bold leading-tight">
              Welcome Back!
              <br />
              Deliciousness Awaits.
            </h2>

            <p className="mt-4 text-orange-100">
              Your favourite meals are just one click away. Login and satisfy
              your cravings!
            </p>
          </div>

          <p className="text-sm text-orange-100">
            © 2026 Foodie. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back!</h2>

          <p className="text-gray-500 mt-2 mb-8">
            Sign in to continue your food journey.
          </p>

          <form className="space-y-6" onSubmit={handleSignIn}>
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value = {email}
                onChange = {(e) => {
                  setEmail(e.target.value)
                }}
                required
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-orange-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value = {password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                  }}
                  required
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-sm font-semibold text-orange-600"
                >
                  {/* {showPassword ? "Hide" : "Show"} */}
                  {showPassword ? <FaRegEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-orange-500 w-4 h-4"
              />

              <label htmlFor="remember" className="text-sm text-gray-600">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition duration-300"
            >
              Sign In →
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-orange-600 font-bold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
