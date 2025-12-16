import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import logo from "../assets/Logo.png";
import logo_main from "../assets/Logo_Main.png";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";

const ForgetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const emailValue = watch("email");

  const onSubmit = async (data) => {
    try {
      if (step === 1) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URI}/api/auth/forgot`, {
          email: data.email,
        });
        toast.success("OTP sent to your email");
        setStep(2);
      } else if (step === 2) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URI}/api/auth/verify-otp`, {
          email: emailValue,
          otp: data.otp,
        });
        toast.success("OTP verified successfully");
        setStep(3);
      } else if (step === 3) {
        await axios.post(`${import.meta.env.VITE_API_BASE_URI}/api/auth/reset`, {
          email: emailValue,
          newPassword: data.password,
        });
        toast.success("Password changed successfully!");
        navigate("/");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(
        error?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="flex items-center justify-center h-[100vh]">
      <div className="login_container bg-gray-50 border border-gray-100 w-[80%] rounded-xl flex justify-center">
        <div className="right_container lg:w-[50%] rounded-l-xl hidden lg:flex items-center justify-center">
          <img src={logo} className="w-[50%]" />
        </div>

        <div className="left_container lg:w-[60%] rounded-r-xl">
          <div className="head_container text-center mt-8">
            <img src={logo_main} className="w-20 m-auto" />
            <p className="font-bold text-3xl">Forgot Password</p>
            <p className="mt-2 text-gray-400">
              {step === 1 && "Enter your email to get an OTP"}
              {step === 2 && "Enter the OTP sent to your email"}
              {step === 3 && "Set your new password"}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="input_container space-y-3 lg:w-[60%] m-auto mt-6">
              {/* Step 1: Email */}
              {step >= 1 && (
                <>
                  <p className="text-gray-500">
                    Email<span className="text-red-500">*</span>
                  </p>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email format",
                      },
                    })}
                    disabled={step !== 1}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </>
              )}

              {/* Step 2: OTP */}
              {step === 2 && (
                <>
                  <p className="text-gray-500">
                    OTP<span className="text-red-500">*</span>
                  </p>
                  <input
                    type="text"
                    placeholder="Enter OTP"
                    className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                    {...register("otp", {
                      required: "OTP is required",
                      pattern: {
                        value: /^\d{6}$/,
                        message: "OTP must be a 6-digit number",
                      },
                    })}
                  />
                  {errors.otp && (
                    <p className="text-red-500 text-sm">{errors.otp.message}</p>
                  )}
                </>
              )}

              {/* Step 3: New Password */}
              {step === 3 && (
                <>
                  <div className="relative">
                    <p className="text-gray-500">
                      New Password<span className="text-red-500">*</span>
                    </p>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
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

                  <div className="relative">
                    <p className="text-gray-500 mt-2">
                      Confirm Password<span className="text-red-500">*</span>
                    </p>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter password"
                      className="w-full border border-gray-200 rounded-md p-1.5 outline-none"
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) =>
                          value === watch("password") ||
                          "Passwords do not match",
                      })}
                    />
                    <span
                      className="absolute top-9 right-3 text-gray-500 cursor-pointer"
                      onClick={() => setConfirmShowPassword((prev) => !prev)}
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm">
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="button_container lg:w-[60%] m-auto mt-4">
              <button
                type="submit"
                className="bg-[#009ED8] text-white w-full p-2.5 rounded-md cursor-pointer"
              >
                {step === 1 && "Send OTP"}
                {step === 2 && "Verify OTP"}
                {step === 3 && "Reset Password"}
              </button>
            </div>
          </form>

          <div className="w-[60%] m-auto text-center mt-4 mb-8">
            <p className="text-gray-500">
              Go back to{" "}
              <Link to="/" className="text-[#009ED8]">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
