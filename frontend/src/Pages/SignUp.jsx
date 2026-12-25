// import React from 'react'

// const SignUp = () => {
//   return (
//     <div>SignUp</div>
//   )
// }

// export default SignUp

import React, { useState } from "react";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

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
            <div className="text-9xl mb-6">🍔</div>

            <h2 className="text-4xl font-bold leading-tight">
              Delicious food
              <br />
              delivered to you.
            </h2>

            <p className="mt-4 text-orange-100">
              Join us and enjoy your favourite meals delivered fresh to your
              doorstep.
            </p>
          </div>

          <p className="text-sm text-orange-100">
            © 2026 Foodie. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>

          <p className="text-gray-500 mt-2 mb-8">
            Sign up to explore delicious food!
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} // iska mtlb jab showpassword true hai to text passsword dikhayega wana dot dot ... dikhayega
                  placeholder="Create a password"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute cursor-pointer right-4 top-3 text-sm text-orange-600 font-semibold"
                >
                  {/* {showPassword ? "Hide" : "Show"} */}
                  {showPassword ? <FaRegEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition duration-300"
            >
              Create Account →
            </button>
          </form>

          <p className="text-center text-gray-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/signin"
              className="text-orange-600 font-bold hover:underline"
            >
              Loginn
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
