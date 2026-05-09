import { useState } from 'react'
import Navbar1 from './Navbar1'
import Navbar2 from './Navbar2'
import Home from './Home'
import About from './About'
// import Mainapp from "./Mainapp"
import About2 from './About2'
import Count from './Count'
import Services from './Services'
import Testimonial from './Testimonial'
import Contact from './Contact'
import Footer from './Footer'

function App() {


  return (
    <>
     <Navbar1 />
     <Navbar2  />
     <Home/>
     <About/>
     <About2/>
<Count/>
      <Services/>
      <Testimonial/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
