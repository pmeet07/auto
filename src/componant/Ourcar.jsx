import React from 'react'
import { motion } from 'framer-motion'
import Card from './Card';
import bmw from '../assets/bmw.jpg';
import Porsche from '../assets/Porsche.jpg';
import supra from '../assets/supra.jpg';
import thar from '../assets/thar.jpg';
import nissan from '../assets/nissan.jpeg';
import mastang from '../assets/mastang.jpeg';

const cars = [
  { id: 1, name: 'BMW', img: bmw, price: '25,0000'},
  { id: 2, name: 'Porsche', img: Porsche, price: '24,0000'},
  { id: 3, name: 'Supra', img: supra, price: '15,00000' },
  { id: 4, name: 'Thar', img: thar, price: '20,00000' },
  { id: 5, name: 'Nissan', img: nissan, price: '40000,000' },
  { id: 6, name: 'Mustang', img: mastang, price: '750,0000' },
];

const carUrls = {
  BMW: 'https://www.bmw.in/en/index.html',
  Porsche: 'https://www.porsche.com/middle-east/_india_/',
  Supra: 'https://www.toyota.com/grsupra/',
  Thar: 'https://auto.mahindra.com/suv/thar/THRN.html',
  Nissan: 'https://www.nissan.in/',
  Mustang: 'https://www.ford.com/cars/mustang/'
};

function Ourcar() {
  return (
    <motion.div 
      className='container pt-24'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Page Title */}
      <motion.h1 
        className='font-bold text-5xl text-center ml-53'
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        Our <motion.span 
          className='text-red-400'
          initial={{ color: '#000000' }}
          animate={{ color: '#f87171' }}
          transition={{ duration: 1 }}
        >
          Cars
        </motion.span>
      </motion.h1>

      {/* Cars Grid */}
      <motion.div 
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 justify-items-center'
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
        }}
        initial="hidden"
        animate="visible"
      >
        {cars.map((car) => (
          <motion.div
            key={car.id}
            variants={{
              hidden: { y: 50, opacity: 0, scale: 0.9 },
              visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.3 } }}
          >
            <Card
              img={car.img}
              name={car.name}
              price={car.price}
              url={carUrls[car.name]}   /* 👈 URL pass karo */
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Ourcar
