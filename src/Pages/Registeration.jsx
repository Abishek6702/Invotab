import React, { useState } from "react";
import axios from 'axios';
import { useForm } from "react-hook-form";
import logo from "../assets/Logo.png";
import logo_main from "../assets/Logo_Main.png";
import { Link, Links, useNavigate } from "react-router-dom";
import google from "../assets/google_icon.svg";
import { ToastContainer, toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Registeration = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URI}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    const result = await response.json();
    console.log('API Response:', result);
    toast.success('Registration successful!');
    navigate('/');
  } catch (error) {
    console.error('Registration failed:', error);
    toast.error('Registration failed. Please try again.');
  }
};

  return (
    <div className="flex items-center justify-center h-[100vh]">
      <div className="login_container bg-gray-50 border border-gray-100 w-full lg:w-[80%] rounded-xl flex justify-center">
        <div className="right_container w-[50%] rounded-l-xl hidden lg:flex items-center justify-center">
          <img src={logo} className="w-[50%]" />
        </div>

        <div className="left_container lg:w-[50%] rounded-r-xl">
          <div className="head_container text-center mt-8">
            <img src={logo_main} className="w-20 m-auto" />
            <p className="font-bold text-3xl">Create an account</p>
            <p className="mt-2 text-gray-400">Start your 30-day free trial.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="input_container space-y-2 lg:w-[60%] m-auto mt-4">
              <p className="text-gray-500">Name<span className="text-red-500">*</span></p>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                {...register("name", {
                  required: "Name is required",
                  pattern: {
                    value: /^[a-zA-Z\s'-]+$/,
                    message:
                      "Name can only contain letters, spaces, apostrophes, and hyphens",
                  },
                })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}

              <p className="text-gray-500">Email<span className="text-red-500">*</span></p>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}

              <div className="relative">
                <p className="text-gray-500">Password<span className="text-red-500">*</span></p>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="*******"
                  className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <span
                  className="absolute top-9 right-3 text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>
            <div className="button_container lg:w-[60%] m-auto mt-4 space-y-3">
              <button
                type="submit"
                className="bg-[#009ED8] text-white w-full p-2.5 rounded-md cursor-pointer"
              >
                Get started
              </button>
              <button
                type="button"
                className="border border-gray-200 w-full p-2.5 rounded-md cursor-pointer text-gray-500 flex items-center justify-center gap-4"
              >
                <img src={google} alt="Google" />
                Sign up with Google
              </button>
            </div>
          </form>

          <div className="lg:w-[60%] m-auto text-center mt-4 mb-8">
            <p className="text-gray-500">
              Already have an account?{" "}
              <Link to="/" className="text-[#009ED8]">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registeration;
