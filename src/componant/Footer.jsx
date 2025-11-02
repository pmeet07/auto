import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Footer() {
  return (
    <>
      <footer className='mt-14 bg-gray-900 text-white'>
        <div className='flex flex-col md:flex-row justify-between p-8 lg:px-28 md:px-16 px-5'>
          {/* About */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            className='w-full md:w-1/4 mb-6 md:mb-0'
          >
            <h1 className='font-semibold text-2xl pb-4'>Auto Dilux</h1>
            <p className='text-sm'>
              © 2025 Auto Dilux. All rights reserved.<br/>
              We pride ourselves on offering a wide selection of quality new and pre-owned vehicles at competitive prices.
              With a commitment to honesty, reliability, and customer satisfaction, we’re here to help you find the perfect car to fit your lifestyle and budget.
              Visit us in person or browse our inventory online — your next vehicle is just a drive away.
            </p>
          </motion.div>

          {/* Pages Links */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7 }} 
            className='mb-6 md:mb-0'
          >
            <h1 className='font-semibold text-xl pb-4 pt-5 md:pt-0'>Pages Links</h1>
            <div className='flex flex-col gap-2 font-medium'>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/' className='p-1'>Home</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/Aboutus' className='p-1'>About Us</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/cars' className='p-1'>Cars</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/Service' className='p-1'>Services</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/contactus' className='p-1'>Contact Us</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/signin_signup' className='p-1'>Register</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/signin_signup' className='p-1'>Login</Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Learn More */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className='mb-6 md:mb-0'
          >
            <h1 className='font-semibold text-xl pb-4 pt-5 md:pt-0'>Learn More</h1>
            <div className='flex flex-col gap-2 font-medium'>
               <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/' className='p-1'>Car Financing Options</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/' className='p-1'>Maintenance Tips</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, color: '#F59E0B' }} transition={{ type: 'spring', stiffness: 300 }}>
                <Link to='/' className='p-1'>Why Choose Auto Dilux?</Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.9 }} 
            className='mt-6 md:mt-0 text-sm md:text-right'
          >
            <p>
              @Copyright developed by <span className='text-yellow-500 font-semibold'>Champion Programmers</span> | All rights reserved
            </p>
          </motion.div>
        </div>
      </footer>
    </>
  )
}

export default Footer
