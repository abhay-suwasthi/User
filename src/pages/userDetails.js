import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5050/api/user/getSingleUser/${id}`
        );

        if (res.data.success) {
          setUser(res.data.data);
        }
      } catch (err) {
        console.error("Error fetching user:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#f5efe6]">
        <p className="text-xl text-[#4e342e]">Loading user details…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#f5efe6]">
        <p className="text-xl text-red-600">User not found</p>
      </div>
    );
  }

  return (
    <div className="bg-[#f5efe6] min-h-screen py-8">
      <div className="container mx-auto px-6">

        {/* Change Password Button */}
        <div className="flex justify-end mb-8">
          <button
            onClick={() => navigate(`/changePassword/${user.email}`)} 
            className="bg-[#6d4c41] text-white px-5 py-2 rounded-lg hover:bg-[#5d4037] text-lg"
          >
            Change Password
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full">

          {/* Header with Avatar & Name */}
          <div className="bg-[#ddd6d5] text-[#4e342e] p-8 flex items-center space-x-6">
              
            {/* Initial Avatar Circle */}
            <div className="w-20 h-20 rounded-full bg-[#6d4c41] text-white flex items-center justify-center text-4xl font-bold">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>

            {/* User Name & Subtitle */}
            <div>
              <h1 className="text-4xl font-bold">{user.name}</h1>
              <p className="text-xl">User Profile</p>
            </div>
          </div>

          {/* Info Section */}
          <div className="p-8 text-[#4e342e] space-y-7">

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-lg">
                <span className="font-semibold text-xl">Email:</span> {user.email}
              </div>
              <div className="text-lg">
                <span className="font-semibold text-xl">Phone:</span> {user.phone || "-"}
              </div>
              <div className="text-lg">
                <span className="font-semibold text-xl">Gender:</span> {user.gender || "-"}
              </div>
              <div className="text-lg">
                <span className="font-semibold text-xl">DOB:</span> {user.dob || "-"}
              </div>
            </div>

            {/* Full Address */}
            <div className="text-lg">
              <span className="font-semibold text-xl">Address:</span>
              <div className="text-gray-700 mt-1">{user.address || "-"}</div>
            </div>

            {/* Created & Updated */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
              <div>
                <span className="font-semibold text-xl">Created At:</span>{" "}
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleString()
                  : "-"}
              </div>
              <div>
                <span className="font-semibold text-xl">Updated At:</span>{" "}
                {user.updatedAt
                  ? new Date(user.updatedAt).toLocaleString()
                  : "-"}
              </div>
            </div>

            {/* Password (masked) */}
            <div className="text-lg">
              <span className="font-semibold text-xl">Password:</span>{" "}
              <span className="tracking-widest text-lg text-gray-700">
                {user.password ? user.password.replace(/./g, "*") : "-"}
              </span>
            </div>

            {/* Back Button */}
            <div>
              <button
                onClick={() => navigate(-1)}
                className="bg-[#6d4c41] text-white px-5 py-2 rounded-lg hover:bg-[#5d4037] text-lg"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;