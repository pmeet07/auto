import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [editingBooking, setEditingBooking] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carModel: "",
    service: "",
    date: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You need to login first to view your bookings.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        setError("You need to login first to view your bookings.");
        setBookings([]);
        return;
      }

      const data = await res.json();
      setBookings(data);
      setError("");
    } catch (err) {
      setError("Failed to fetch bookings. Please try again later.");
    }
  };

  const handleCancel = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You need to login first to cancel a booking.");
      return;
    }

    if (window.confirm("Are you sure you want to cancel this booking?")) {
      await fetch(`http://localhost:5000/api/bookings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBookings();
    }
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking._id);
    setFormData({
      name: booking.name,
      phone: booking.phone,
      carModel: booking.carModel,
      service: booking.service,
      date: booking.date ? booking.date.split("T")[0] : new Date().toISOString().split("T")[0]
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("You need to login first to update a booking.");
      return;
    }

    await fetch(`http://localhost:5000/api/bookings/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });
    setEditingBooking(null);
    fetchBookings();
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
        <div className="w-full max-w-3xl">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 animate-pulse">
            Your Bookings
          </h2>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className=" bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 text-center text-lg"
            >
              {error}
            </motion.div>
          )}

          {!error && bookings.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-500 text-lg mt-6"
            >
              No bookings found.
            </motion.div>
          )}

          <AnimatePresence>
            <div className="space-y-6">
              {bookings.map((booking) => (
                <motion.div
                  key={booking._id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`bg-white shadow-lg rounded-2xl p-6 cursor-pointer hover:shadow-2xl transition-all ${
                    editingBooking === booking._id ? "border-2 border-blue-400" : ""
                  }`}
                >
                  {editingBooking === booking._id ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className="border border-gray-300 p-2 w-full rounded-lg focus:outline-blue-400"
                      />
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone"
                        className="border border-gray-300 p-2 w-full rounded-lg focus:outline-blue-400"
                      />
                      <input
                        type="text"
                        name="carModel"
                        value={formData.carModel}
                        onChange={handleChange}
                        placeholder="Car Model"
                        className="border border-gray-300 p-2 w-full rounded-lg focus:outline-blue-400"
                      />
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="border border-gray-300 p-2 w-full rounded-lg focus:outline-blue-400"
                      >
                         <option value="">Select Service</option>
              <option>Engine Check</option>
              <option>Battery Service</option>
              <option>Transmission</option>
              <option>Detailing</option>
                      </select>
                      <input
                        type="date"
                        name="date"
                        value={formData.date || new Date().toISOString().split("T")[0]}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="border border-gray-300 p-2 w-full rounded-lg focus:outline-blue-400"
                      />
                      <div className="flex gap-3 mt-3 justify-end">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleUpdate(booking._id)}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
                        >
                          Save
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setEditingBooking(null)}
                          className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                        >
                          Cancel
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      layout
                      className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="space-y-1">
                        <div className="text-gray-700"><strong>Name:</strong> {booking.name}</div>
                        <div className="text-gray-700"><strong>Phone:</strong> {booking.phone}</div>
                        <div className="text-gray-700"><strong>Car Model:</strong> {booking.carModel}</div>
                        <div className="text-gray-700"><strong>Service:</strong> {booking.service}</div>
                        <div className="text-gray-700"><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</div>
                      </div>
                      <div className="flex gap-3 mt-3 md:mt-0 flex-wrap">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(booking)}
                          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                          Edit
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleCancel(booking._id)}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          Cancel
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Bookings;
