import React from 'react'
import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";
import img from '../assets/logo.jpg';
import Header from '../componant/Header';
import Footer from '../componant/Footer';
const Contactus = () => {
  return (
    <>
    <Header/>
    <div  className="min-h-screen flex items-center justify-center bg-cover bg-center p-6" style={{ backgroundImage: `url(${img})` }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl p-12 text-center"
      >
        <h1 className="text-4xl font-extrabold text-purple-600 mb-6">Contact Information</h1>
        <p className="text-slate-600 mb-10">Reach out to us using the details below.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center rounded-2xl bg-purple-50 p-6 shadow"
          >
            <Phone className="h-10 w-10 text-purple-600 mb-3" />
            <h2 className="text-lg font-semibold text-slate-800">Phone</h2>
            <p className="text-slate-600 mt-1">9484472929</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center rounded-2xl bg-pink-50 p-6 shadow"
          >
            <MapPin className="h-10 w-10 text-pink-600 mb-3" />
            <h2 className="text-lg font-semibold text-slate-800">Address</h2>
            <p className="text-slate-600 mt-1">surat lpsavani rode </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center rounded-2xl bg-red-50 p-6 shadow"
          >
            <Mail className="h-10 w-10 text-red-600 mb-3" />
            <h2 className="text-lg font-semibold text-slate-800">Email</h2>
            <p className="text-slate-600 mt-1">autodilux@gmail.com</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
    <Footer/>
    </>
  )
}

export default Contactus
