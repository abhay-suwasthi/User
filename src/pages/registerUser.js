import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RegisterUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    address: "",
    dob: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match ❌");
      return;
    }

    try {
      const { confirmPassword, ...dataToSend } = formData;

      const res = await axios.post(
        "http://localhost:5050/api/user/register",
        dataToSend
      );

      toast.success(res.data.msg || "Registered successfully 🎉");

      // Reset the form
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        address: "",
        dob: "",
        phone: ""
      });

    } catch (err) {
      const msg =
        err.response?.data?.msg || "Something went wrong ❌";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5efe6]">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl w-[450px] flex flex-col gap-4"
      >
        <h2 className="text-3xl font-bold text-center text-[#4e342e]">
          Create Account
        </h2>

        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="border p-3 rounded-md bg-white focus:ring-2 focus:ring-[#8d6e63]"
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-3 rounded-md focus:ring-2 focus:ring-[#8d6e63]"
        />

        <button
          type="submit"
          className="bg-[#6d4c41] text-white py-3 rounded-md hover:bg-[#5d4037] transition"
        >
          Register
        </button>
      </form>

      {/* Toast container displays toast messages */}
      <ToastContainer position="top-center" autoClose={4000} />
    </div>
  );
};

export default RegisterUser;