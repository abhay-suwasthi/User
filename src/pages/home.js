import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [user, setUser] = useState(null);
  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {
    fetchProfile();
    fetchUsers();
  }, []);

  // fetch protected user profile
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return console.log("No token saved");

      const res = await axios.get(
        "http://localhost:5050/api/user/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`, // MUST use Bearer format :contentReference[oaicite:1]{index=1}
          },
        }
      );

      if (res.data.success) {
        setUser(res.data.data);
      } else {
        console.log("Profile not fetched", res.data);
      }
    } catch (err) {
      console.error("Profile fetch error:", err.response?.data || err.message);
    }
  };

  // fetch all users (public or protected depending on your backend)
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/user/allUsers");
      setTotalUsers(res.data.data.length);
    } catch (err) {
      console.error("Users fetch error:", err.response?.data || err.message);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold text-[#4e342e] mb-4">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h2>Total Users</h2>
          <p className="text-2xl font-bold">{totalUsers}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2>Name</h2>
          <p>{user?.name || "Loading..."}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2>Email</h2>
          <p>{user?.email || "Loading..."}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">My Profile</h2>

        {user ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>DOB:</strong> {user.dob}</p>
            <p><strong>Address:</strong> {user.address}</p>
          </>
        ) : (
          <p>Loading profile…</p>
        )}
      </div>
    </>
  );
};

export default Home;