import React from "react";
import { motion } from "framer-motion";
import img from "../assets/about1.jpg";
import img1 from "../assets/about2.jpg.jpg";

const Vision = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 via-blue-50 to-gray-100 py-16 px-6">
      {/* Section 1 - Vision */}
      <motion.div
        className="flex flex-col justify-center md:flex-row items-center gap-10 max-w-6xl mx-auto"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Image */}
        <motion.div
          className="w-full md:w-2/5"
          variants={{
            hidden: { scale: 0.8, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: { duration: 0.8, ease: "easeOut" },
            },
          }}
        >
          <motion.img
            src={img}
            className="rounded-2xl shadow-2xl"
            whileHover={{ scale: 1.05, rotate: 1 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          className="w-full md:w-2/4 space-y-4"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
          }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-blue-700"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            Our Vision
          </motion.h1>
          <motion.h2
            className="font-semibold text-lg lg:text-2xl text-gray-700"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            Empower individuals to achieve sustainable mobility solutions and
            inspire a positive impact on the environment through innovative and
            accessible car services.
          </motion.h2>
          <motion.p
            className="text-sm lg:text-base text-gray-600 leading-relaxed"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            Welcome to <span className="font-bold text-blue-700">Auto_Dilux</span>!  
            We're more than just a car dealership — we're your trusted automotive
            partner. Based in Gujarat, India, we've proudly served our community
            with honesty, integrity, and exceptional service.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Section 2 - Promise */}
      <motion.div
        className="flex flex-col-reverse justify-center md:flex-row items-center gap-10 mt-20 max-w-6xl mx-auto"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Text */}
        <motion.div
          className="w-full md:w-2/4 space-y-4"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
          }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-blue-700"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            Our Promise
          </motion.h1>
          <motion.h2
            className="font-semibold text-lg lg:text-2xl text-gray-700"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            We believe buying a car should be exciting — not stressful. That's
            why we offer:
          </motion.h2>
          <motion.ul
            className="list-disc list-inside text-sm lg:text-base text-gray-600 space-y-2"
            variants={{
              hidden: { y: 50, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
          >
            <li>A wide selection of top-quality vehicles from trusted brands</li>
            <li>Competitive financing options to fit every credit situation</li>
            <li>A friendly, no-pressure sales experience</li>
            <li>Certified technicians for expert service and maintenance</li>
          </motion.ul>
        </motion.div>

        {/* Image */}
        <motion.div
          className="w-full md:w-2/5"
          variants={{
            hidden: { scale: 0.8, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: { duration: 0.8, ease: "easeOut" },
            },
          }}
        >
          <motion.img
            src={img1}
            className="rounded-2xl shadow-2xl"
            whileHover={{ scale: 1.05, rotate: -1 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Vision;
