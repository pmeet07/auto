import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/signin_signup"); // redirect to login/signup page
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
        integrity="sha512-Evv84Mr4kqVGRNSgIGL/F/aIDqQb7xQ2vcrdIwxfjThSH8CSR7PBEakCr51Ck+w+/U6swU2Im1vVX0SVk9ABhg=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />

      <div className="h-20 bg-gradient-to-r from-black via-gray-900 to-black text-white flex justify-between items-center px-6 shadow-lg sticky top-0 z-50">
        {/* Logo */}
        <div className="text-3xl font-bold flex items-center gap-2 animate-pulse">
          <i className="fa-solid fa-car text-yellow-500"></i>
          Auto_Dilux
        </div>

        {/* Navigation */}
        <nav className="flex gap-6 md:gap-8 items-center">
          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              Home
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/Aboutus" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              About Us
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/cars" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              Cars
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/Service" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              Services
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/Bookings" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              Bookings
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/Carbookings" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              car bookngs
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/contactus" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
              Contact Us
            </Link>
          </motion.div>

          {!token ? (
            <motion.div whileHover={{ scale: 1.2, color: "#F59E0B" }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/signin_signup" className="text-white font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-500 after:transition-all after:duration-300 hover:after:w-full">
                Sign In/Sign Up
              </Link>
            </motion.div>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700 transition"
            >
              Logout {user?.name ? `(${user.name})` : ""}
            </button>
          )}
        </nav>
      </div>
    </>
  );
}

export default Header;
