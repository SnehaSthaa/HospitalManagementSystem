import React from 'react'

const Hero = ({title,imageUrl}) => {
  return (
    <div className="hero container">
      <div className="banner">
      <h1>{title}</h1>
    <p>
🩵 CareConnect — Empowering Your Health Through Connection. CareConnect is a trusted digital healthcare
platform built to make medical care simple and accessible. We bring patients, doctors, and healthcare
services together in one place, so you can manage your health anytime, anywhere with confidence.
From booking appointments and consulting online to accessing medical support, CareConnect helps you take
control of your wellbeing with convenience.<br/> Because when care and connection come together, your health
truly thrives, empowering you to live a healthier, happier, more connected life.
</p>
    </div>
    <div className="banner">
      <img src={imageUrl} alt="hero" className="animated-image"/>
      <span>
        <img src="/Images/Vector.png" alt="vector"/>
        </span>
    </div>
    </div>
  )
}

export default Hero;
