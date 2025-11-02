import React from 'react'
import { FaTools, FaCarBattery, FaCogs, FaBrush } from "react-icons/fa";
import img from '../assets/logo.jpg';
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Ourservice() {
   const navigate = useNavigate();

   return (
    <div 
      className="min-h-screen p-6 text-center bg-cover bg-center" 
      style={{ backgroundImage: `url(${img})` }}
    >
      <motion.h1 
        className="text-3xl font-bold mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Our <span className='text-red-400'>services</span>
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-40">
        {/* Engine Check */}
        <motion.div 
          className="bg-white p-6 rounded-xl shadow cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="text-4xl mb-3 text-blue-600 flex justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <FaTools />
          </motion.div>
          <h2 className="text-xl font-semibold mb-2">Engine Check</h2>
          <p className="text-gray-600 text-sm">Complete engine diagnostics and repair.</p>
        </motion.div>

        {/* Battery Service */}
        <motion.div 
          className="bg-white p-6 rounded-xl shadow cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="text-4xl mb-3 text-green-600 flex justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <FaCarBattery />
          </motion.div>
          <h2 className="text-xl font-semibold mb-2">Battery Service</h2>
          <p className="text-gray-600 text-sm">Fast and reliable battery replacement.</p>
        </motion.div>

        {/* Transmission */}
        <motion.div 
          className="bg-white p-6 rounded-xl shadow cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div 
            className="text-4xl mb-3 text-red-600 flex justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <FaCogs />
          </motion.div>
          <h2 className="text-xl font-semibold mb-2">Transmission</h2>
          <p className="text-gray-600 text-sm">Maintenance and transmission repair.</p>
        </motion.div>

        {/* Detailing */}
        <motion.div 
          className="bg-white p-6 rounded-xl shadow cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="text-4xl mb-3 text-purple-600 flex justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <FaBrush />
          </motion.div>
          <h2 className="text-xl font-semibold mb-2">Detailing</h2>
          <p className="text-gray-600 text-sm">Professional cleaning and car detailing.</p>
        </motion.div>
      </div>

      <motion.button 
        onClick={() => navigate("/Bookservice")} 
        className="mt-10 px-6 py-3 bg-blue-600 text-white rounded-lg"
        whileHover={{ scale: 1.1, backgroundColor: "#2563eb" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        Book Service
      </motion.button>
    </div>
   )
}

export default Ourservice
