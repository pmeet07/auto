// src/routes/carBookingRoutes.js
const express = require("express");
const router = express.Router();

const {
  createCarBooking,
  getCarBookings,
  deleteCarBooking,
} = require("../controllers/carBookingController");

// POST /api/car-bookings
router.post("/", createCarBooking);

// GET /api/car-bookings
router.get("/", getCarBookings);

// DELETE /api/car-bookings/:id
router.delete("/:id", deleteCarBooking);

module.exports = router;
