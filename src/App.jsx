import React from 'react'
import { Route, Routes ,} from 'react-router-dom'
import Home from './pages/Home';
import Aboutus from './pages/Aboutus';
import Cars from './pages/Cars';
import Service from './pages/Service';
import Contactus from './pages/Contactus';
import Signin_signup from './pages/Signin_signup';
import BookService from './componant/Bookservice';
import Bookings from './componant/Bookings';
import Carbook from './componant/Carbook';
import BookingSuccess from './componant/BookingSuccess';
import Carbookings from './componant/Carbookings';

const App = () => {
  return (
    <>
   
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/Aboutus' element={<Aboutus/>} />
      <Route path='/cars' element={<Cars/>}/> 
      <Route path='/service' element={<Service/>}/>
      <Route path='/contactus' element={<Contactus/>}/>
   <Route path='/signin_signup' element={<Signin_signup/>}/>
   <Route path="/Bookservice" element={<BookService />} />
   <Route path="/bookings" element={<Bookings />} />
   <Route path="/carbookings" element={<Carbookings />} />
    <Route path="/carbook" element={<Carbook />} />
    <Route path="/BookingSuccess" element={<BookingSuccess />} />
    </Routes>
  
    </>
    
  
  )
}

export default App
