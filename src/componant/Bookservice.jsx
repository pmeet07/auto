import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import img from "../assets/logo.jpg";

const Bookservice = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carModel: "",
    service: "",
    date: ""
  });

  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    let { name, value } = e.target;

    // Restrict name input → alphabets & spaces only
    if (name === "name") {
      value = value.replace(/[^A-Za-z\s]/g, ""); // remove numbers & special chars
      if (value.startsWith(" ")) {
        value = value.trimStart(); // prevent starting spaces
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  // Validation function
  const validate = () => {
    let errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      errors.name = "Name must contain only alphabets and spaces";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = "Phone number must be 10 digits";
    }

    if (!formData.carModel.trim()) {
      errors.carModel = "Car model is required";
    } else if (formData.carModel.length < 2) {
      errors.carModel = "Car model must be at least 2 characters";
    }

    if (!formData.service) {
      errors.service = "Please select a service";
    }

    if (!formData.date) {
      errors.date = "Please select a date";
    } else if (formData.date < today) {
      errors.date = "Date cannot be in the past";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return; // stop if validation fails
    }

    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    alert(data.message);
    setFormData({ name: "", phone: "", carModel: "", service: "", date: "" });
    navigate("/bookings");
  };

  return (
    <>
      <Header/>
      <div
        className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 bg-cover"
        style={{ backgroundImage: `url(${img})` }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md mb-8"
        >
          <h1 className="text-2xl font-bold text-center mb-6">Book a Service</h1>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.name && <p className="text-red-500 text-sm">{formErrors.name}</p>}
            </div>

            <div>
              <input
                type="number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.phone && <p className="text-red-500 text-sm">{formErrors.phone}</p>}
            </div>

            <div>
              <input
                type="text"
                name="carModel"
                value={formData.carModel}
                onChange={handleChange}
                placeholder="Car Model"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.carModel && <p className="text-red-500 text-sm">{formErrors.carModel}</p>}
            </div>

            <div>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Service</option>
                <option>Engine Check</option>
                <option>Battery Service</option>
                <option>Transmission</option>
                <option>Detailing</option>
              </select>
              {formErrors.service && <p className="text-red-500 text-sm">{formErrors.service}</p>}
            </div>

            <div>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={today}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              {formErrors.date && <p className="text-red-500 text-sm">{formErrors.date}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition transform hover:scale-105"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </div>
      <Footer/>
    </>
  );
};

export default Bookservice;
