const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Booking = require("../models/Booking");

// Create booking (protected)
router.post("/", auth, async (req, res) => {
  try {
    const { name, phone, carModel, service, date } = req.body;
    if (!name || !phone || !carModel || !service || !date) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const newBooking = new Booking({
      name,
      phone,
      carModel,
      service,
      date,
      user: req.user.id
    });

    await newBooking.save();
    return res.json({ message: "Booking created successfully", booking: newBooking });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Get bookings for logged-in user (protected)
router.get("/", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).sort({ date: -1 });
    return res.json(bookings);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Delete a booking (only owner)
router.delete("/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to delete this booking" });
    }

    await Booking.findByIdAndDelete(req.params.id);
    return res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Update a booking (only owner)
router.put("/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Only allow the owner to update
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this booking" });
    }

    // Update allowed fields
    const { name, phone, carModel, service, date } = req.body;
    booking.name = name || booking.name;
    booking.phone = phone || booking.phone;
    booking.carModel = carModel || booking.carModel;
    booking.service = service || booking.service;
    booking.date = date || booking.date;

    await booking.save();
    res.json({ message: "Booking updated successfully", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update booking" });
  }
});

module.exports = router;
