const mongoose = require("mongoose");

const CarBookingSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email:    { type: String, required: true },
  phone:    { type: String, required: true },
  date:     { type: Date, required: true },
  car: {
    name:  { type: String },
    price: { type: String },
    img:   { type: String },
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("CarBooking", CarBookingSchema);
