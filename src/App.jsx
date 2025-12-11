import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Program from './Components/Programs/Program'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonias from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'



function App() {
 

  return (
    <>
   <Navbar/>
   <Hero/>
    <Title subTitle ="Our Program" title = "What We Offer"/>
   <Program/>
   <About/>
   <Title subTitle ="Gallery" title = "Campus Photos"/>
  <Campus/>
   <Title subTitle ="TESTIMONIALS" title = "What Student Says"/>
  <Testimonias/>
  <Title subTitle ="Contact US" title = "Get in Touch"/>
  <Contact/>
  <Footer/>

    </>
  )
}

export default App
