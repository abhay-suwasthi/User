import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState(null);

  const updateUserFromStorage = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserName(parsedUser.name); // 👈 show name
    } else {
      setUserName(null);
    }
  };

  useEffect(() => {
    // initial load
    updateUserFromStorage();

    // listen for login/logout events
    window.addEventListener("authChange", updateUserFromStorage);

    return () => {
      window.removeEventListener("authChange", updateUserFromStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUserName(null);

    // notify other components
    window.dispatchEvent(new Event("authChange"));

    navigate("/");
  };

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-[#4e342e]">Admin Dashboard</h1>

      <div className="flex items-center space-x-4">
        {userName ? (
          <>
            <span className="text-sm text-gray-700">
              Hello, <b>{userName}</b>
            </span>
            <button
              onClick={handleLogout}
              className="bg-[#6d4c41] text-white px-3 py-1 rounded hover:bg-[#5d3b31]"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/")}
            className="bg-[#6d4c41] text-white px-3 py-1 rounded hover:bg-[#5d3b31]"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;