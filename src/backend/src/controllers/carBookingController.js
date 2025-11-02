// src/controllers/carBookingController.js
const CarBooking = require("../models/CarBooking");

// Create new car booking
exports.createCarBooking = async (req, res) => {
  try {
    const booking = await CarBooking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all car bookings
exports.getCarBookings = async (req, res) => {
  try {
    const bookings = await CarBooking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete car booking
exports.deleteCarBooking = async (req, res) => {
  try {
    const deleted = await CarBooking.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted", id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
