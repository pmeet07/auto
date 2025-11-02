import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";

const FILE_NAME = "CarBookings.jsx";

// Fixed admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";
const ADMIN_TOKEN = "admin-fixed-token"; // Fake token for demo

const CarBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token === ADMIN_TOKEN) {
      setIsAdmin(true);
      fetchBookings(token);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginData.username === ADMIN_USERNAME &&
      loginData.password === ADMIN_PASSWORD
    ) {
      localStorage.setItem("token", ADMIN_TOKEN);
      setIsAdmin(true);
      setError("");
      fetchBookings(ADMIN_TOKEN);
    } else {
      setError("Invalid admin credentials.");
    }
  };

  const fetchBookings = async (token) => {
    try {
      const res = await fetch("http://localhost:5000/api/car-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setBookings(data);
      setError(data.length === 0 ? "No bookings found." : "");
    } catch (err) {
      console.error(`[${FILE_NAME}] fetchBookings error:`, err);
      setError("Failed to fetch bookings.");
    }
  };

  // Delete booking
  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/car-bookings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${ADMIN_TOKEN}` },
      });

      if (!res.ok) throw new Error(`Failed to delete (status ${res.status})`);

      // Remove from state
      setBookings(bookings.filter((b) => b._id !== id));
    } catch (err) {
      console.error(`[${FILE_NAME}] handleCancel error:`, err);
      setError("Failed to cancel booking.");
    }
  };

  const BookingCard = ({ booking }) => (
    <motion.div
      key={booking._id}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all flex justify-between items-center gap-4"
    >
      <div className="flex-1 space-y-1">
        <div><strong>Name:</strong> {booking.fullName}</div>
        <div><strong>Email:</strong> {booking.email}</div>
        <div><strong>Phone:</strong> {booking.phone}</div>
        <div><strong>Car:</strong> {booking.car?.name || "N/A"}</div>
        <div><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</div>
        <button
          onClick={() => handleCancel(booking._id)}
          className="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Cancel Booking
        </button>
      </div>
      {booking.car?.img && (
        <img
          src={booking.car.img}
          alt={booking.car.name}
          className="w-32 h-20 object-cover rounded"
        />
      )}
    </motion.div>
  );

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
        <div className="w-full max-w-3xl">
          {!isAdmin ? (
            <form
              onSubmit={handleLogin}
              className="bg-white shadow-lg rounded-2xl p-6 space-y-4"
            >
              <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">
                Admin Login
              </h2>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
                  {error}
                </div>
              )}
              <div>
                <label className="block mb-2 font-semibold">Username</label>
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData({ ...loginData, username: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </button>
            </form>
          ) : (
            <>
              <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
                My Car Bookings
              </h2>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center text-lg">
                  {error}
                </div>
              )}
              <AnimatePresence>
                <div className="space-y-6">
                  {bookings.map((booking) => (
                    <BookingCard key={booking._id} booking={booking} />
                  ))}
                </div>
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CarBookings;
