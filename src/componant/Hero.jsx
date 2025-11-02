import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import logoImg from '../assets/logo.jpg'

const Hero = () => {
  const navigate = useNavigate(); // hook for navigation

  const handleExplore = () => {
    navigate('/aboutus'); // navigate to Cars page
  }

  return (
    <>
      <motion.div 
        className='hero bg-gray-300 h-96 flex flex-col justify-center items-center text-center text-white'
        style={{
          backgroundImage: `url(${logoImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 
          className='text-3xl'
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Welcome to Auto Dilux
        </motion.h1>
        <motion.p 
          className='text-2xl'
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Your trusted car dealership
        </motion.p>
        <motion.button 
          className='mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-800'
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleExplore} // navigate on click
        >
          Explore Now
        </motion.button>
      </motion.div>

      <motion.div 
        className='bg-gray-300 h-50 flex justify-center items-center space-x-8'
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <motion.p
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          Top brands, fair prices, excellent support.
        </motion.p>
        <motion.p
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          Customer‑first service, trusted nationwide.
        </motion.p>
      </motion.div> 
    </>
  )
}

export default Hero
