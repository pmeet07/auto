import React from 'react'
import Header from '../componant/Header'
import Vision from '../componant/Vision'
import Footer from '../componant/Footer'
const aboutus = () => {
  return (
   <>
   <Header/>
    <div className='container pt-24'>
        <div>
            <h1 className='font-bold text-5xl text-center ml-53'>about <spen className='text-red-400'>us</spen></h1>
        </div>
    </div>
    <Vision/>
    <Footer/>
    </>  
  )
}

export default aboutus
