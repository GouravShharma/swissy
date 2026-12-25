// import React from 'react'

// const SignUp = () => {
//   return (
//     <div>SignUp</div>
//   )
// }

// export default SignUp

import React, { useState } from "react";
import axios from "axios";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const roles = [
    { label: "User", value: "user" },
    { label: "Owner", value: "owner" },
    { label: "Delivery Boy", value: "deliveryBoy" },
  ];

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${"http://localhost:8000"}/api/auth/signup`,
        {
          fullName,
          mobile,
          email,
          password,
          role,
        },
        { withCredentials: true },
      );
      console.log(result);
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
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>

          <p className="text-gray-500 mt-2 mb-8">
            Sign up to explore delicious food!
          </p>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                required
                placeholder="Enter your email"
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                className={`w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 ${
                  email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                    ? "border-red-500"
                    : "border-gray-200 focus:border-orange-500"
                }`}
              />
              {email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
                <p className="text-red-500 text-sm mt-1">
                  Please enter a valid email address.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={mobile}
                placeholder="Enter your mobile number"
                onChange={(e) => setMobile(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} // iska mtlb jab showpassword true hai to text passsword dikhayega wana dot dot ... dikhayega
                  placeholder="Create a password"
                  value={password}
                  minLength={8}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 ${password.length > 0 && password.length < 8 ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-orange-500"}`}
                />
                {password.length > 0 && password.length < 8 && (
                  <p className="text-red-500 text-sm mt-2">
                    Please enter at least 8 digit password
                  </p>
                )}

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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Roles <span className="text-red-500">*</span>
              </label>

              <div className="flex gap-2">
                {roles.map((roleOptions) => {
                  return (
                    <button
                      key={roleOptions.value}
                      type="button"
                      onClick={() => {
                        setRole(roleOptions.value);
                      }}
                      className={`text-gray-700 border-1 text-center font-semibold p-2 bg-orange-500 hover:bg-orange-600 rounded-xl cursor-pointer ${role === roleOptions.value ? "bg-orange-600 text-white" : "bg-white"}`}
                    >
                      {roleOptions.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 transition duration-300"
            >
              Create Account →
            </button>
          </form>

          <span className="flex justify-center font-medium text-black">Or</span>

          <button
            type="button"
            className="flex gap-2 cursor-pointer text-center font-medium  px-2 py-2 m-2 rounded-xl shadow-lg bg-black text-white justify-center items-center w-full"
          >
            <FcGoogle size={20} />
            Sign in with Google
          </button>

          <p className="text-center text-gray-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/signin"
              className="text-orange-600 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
