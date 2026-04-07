import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/home" },
    { name: "User Management", path: "/userManagement" },
    { name: "Create New User", path: "/register" }
  ];

  return (
    <div className="w-64 h-screen bg-[#4e342e] text-white fixed left-0 top-0 p-5">
      <h2 className="text-2xl font-bold mb-8">User Management</h2>

      <ul className="space-y-4">
        {menu.map((item, index) => (
          <li
            key={index}
            onClick={() => navigate(item.path)}
            className={`cursor-pointer p-2 rounded ${
              location.pathname === item.path
                ? "bg-[#6d4c41]"
                : "hover:bg-[#5d4037]"
            }`}
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;