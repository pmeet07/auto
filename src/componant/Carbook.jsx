import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function CarBook() {
  const location = useLocation();
  const navigate = useNavigate();

  const { car } = location.state || {};
  const [bookingId, setBookingId] = useState(null);

  // Controlled form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: ""
  });

  const [errors, setErrors] = useState({});

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.fullName)) {
      newErrors.fullName = "Name must contain only alphabets and spaces";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    } else if (formData.date < today) {
      newErrors.date = "Date cannot be in the past";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBook = async (e) => {
    e.preventDefault();

    if (!validate()) return; // stop if validation fails

    const payload = {
      ...formData,
      car,
    };

    try {
      const res = await fetch("http://localhost:5000/api/car-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to book car");

      const data = await res.json();
      setBookingId(data._id); // Save id for cancel
      navigate("/bookingSuccess", { state: { car, bookingId: data._id } });
    } catch (err) {
      console.error("Booking error:", err);
      alert("Booking Failed ❌");
    }
  };

  const handleCancel = async () => {
    try {
      if (bookingId) {
        await fetch(`http://localhost:5000/api/car-bookings/${bookingId}`, {
          method: "DELETE",
        });
        alert("Booking cancelled ❌");
      }
    } catch (err) {
      console.error("Cancel error:", err);
    } finally {
      navigate(-1);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-10 p-10 min-h-screen bg-gradient-to-br from-gray-700 via-gray-500 to-black text-white">
      {/* Left: Booking Form */}
      <motion.div
        className="flex-1 backdrop-blur-xl bg-white/10 p-10 rounded-3xl shadow-2xl border border-white/20"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h1 className="text-5xl mb-10 text-center font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-md">
          🚘 Car Booking
        </h1>

        <form onSubmit={handleBook} className="flex flex-col gap-6">
          <div>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="p-4 w-full rounded-xl bg-gray-900/70 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none"
            />
            {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="p-4 w-full rounded-xl bg-gray-900/70 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="number"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="p-4 w-full rounded-xl bg-gray-900/70 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none"
            />
            {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <input
              type="date"
              name="date"
              value={formData.date}
              min={today}
              onChange={handleChange}
              className="p-4 w-full rounded-xl bg-gray-900/70 border border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 outline-none"
            />
            {errors.date && <p className="text-red-400 text-sm mt-1">{errors.date}</p>}
          </div>

          <div className="flex gap-6 mt-6 justify-center">
            <motion.button
              type="submit"
              className="px-10 py-3 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
              whileHover={{ scale: 1.1 }}
            >
              ✅ Book Now
            </motion.button>
            <motion.button
              type="button"
              onClick={handleCancel}
              className="px-10 py-3 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
              whileHover={{ scale: 1.1 }}
            >
              ❌ Cancel
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Right: Car Info */}
      <motion.div
        className="flex-1 flex flex-col items-center justify-center backdrop-blur-xl bg-white/10 p-10 rounded-3xl shadow-2xl border border-white/20"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
      >
        {car ? (
          <>
            <motion.img
              src={car.img}
              alt={car.name}
              className="w-full max-h-96 object-cover rounded-2xl mb-6 shadow-2xl border border-white/30"
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-md">
              {car.name}
            </h2>
            <p className="text-2xl font-semibold text-green-400 mt-3 drop-shadow-sm">
              {car.price}
            </p>
            <p className="text-gray-300 text-center mt-4 max-w-md leading-relaxed">
              Experience{" "}
              <span className="text-cyan-400 font-semibold">{car.name}</span> — 
              where <span className="italic">luxury</span> meets{" "}
              <span className="italic">performance</span>. Book now and own the
              road in style 🚀
            </p>
          </>
        ) : (
          <p className="text-gray-400">No car selected</p>
        )}
      </motion.div>
    </div>
  );
}

export default CarBook;
