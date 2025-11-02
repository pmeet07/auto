import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

function BookingSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { car, bookingId } = location.state || {};

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-400 to-blue-600 text-white p-10">
      <motion.div
        className="bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/30 text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h1 className="text-5xl font-bold mb-6">🎉 Booking Confirmed!</h1>
        {car && (
          <>
            <img
              src={car.img}
              alt={car.name}
              className="w-full max-w-md rounded-xl mb-4 shadow-lg border border-white/30"
            />
            <h2 className="text-3xl font-semibold mb-2">{car.name}</h2>
            <p className="text-xl text-green-200 mb-4">Booking ID: {bookingId}</p>
          </>
        )}
        <p className="mb-6">Thank you for booking with us! Your car is ready 🚗💨</p>
        <motion.button
          onClick={() => navigate("/")}
          className="px-8 py-3 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          whileHover={{ scale: 1.1 }}
        >
          Go to Home
        </motion.button>
      </motion.div>
    </div>
  );
}

export default BookingSuccess;
