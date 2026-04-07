import React, { useState } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">

      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      {/* Main */}
      <div className="md:ml-64 w-full">

        <Navbar setIsOpen={setIsOpen} />

        <div className="p-6 bg-[#f5efe6] min-h-screen">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Layout;