import React from 'react';
import Header from '../componant/Header';
import Login from '../componant/Login';
import Footer from '../componant/Footer';
import image from '../assets/logo.jpg'; // Correct image import

const Signin_signup = () => {
  return (
    <>
      <Header />
      {/* Background wrapper */}
      <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Blurred Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm  scale-110 "
          style={{ backgroundImage: `url(${image})` }}
        ></div>

        {/* Foreground content */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full">
          <Login />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Signin_signup;
