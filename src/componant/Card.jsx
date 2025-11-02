import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function Card({ id, img, name, price, url }) {
  const navigate = useNavigate();

const handleBookNow = () => {
  navigate("/carbook", { state: { car: { id, img, name, price } } });
};


  return (
    <motion.div
      key={id}
      className="border-2 border-gray-300 bg-slate-100 text-black rounded-xl mb-4 cursor-pointer shadow-md overflow-hidden ml-20"
      whileHover={{ scale: 1.05, y: -5, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <img src={img} alt={name} className="w-full h-48 object-cover rounded-t-xl" />

      <div className="p-4 flex flex-col items-center">
        <h1 className="font-bold text-xl text-red-400 mb-2 text-center">{name}</h1>
        <p className="text-gray-700 text-sm mb-4 text-center">
          Equipped with a powerful engine, advanced safety features, and modern tech, this vehicle is designed to elevate your driving experience.
          Whether you're commuting, traveling, or cruising the city, the {name} delivers exceptional value and style — all at an affordable price.
        </p>
        <h3 className="font-semibold text-xl mb-4">{price}</h3>

        <div className="flex gap-4">
          {/* Learn More Button */}
          <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 text-white text-lg px-5 py-2 rounded-xl font-semibold hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Learn More
          </motion.a>

          {/* Book Now Button */}
          <motion.button
            onClick={handleBookNow}
            className="bg-blue-600 text-white text-lg px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default Card;
