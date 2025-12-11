import React from 'react'
import { FaArrowRight } from "react-icons/fa";

import './Hero.css'

function Hero() {
  return (
    <div className='hero container'>
       <div className="hero-text">
        <h1>We Ensure better Education for a better world</h1>
        <p>Our cutting-edge curriculm is designed to empower students with the knowledge, skill, and experiences needed to excel in the dynamic field of education</p>

        <button className='btn'>Explore more <FaArrowRight className='icon' />
</button>
       </div>
    </div>
  )
}

export default Hero 