import React from 'react'
import Hero from '../components/Hero';
import Biography from '../components/Biography';

const AboutUs = () => {
  return (
    <div>
      <Hero title="Learn More About Us| CareConnect" imageUrl="/Images/About.png"/>
     <Biography  imageUrl={"/Images/whoweare.png"}/>
    </div>
  )
}

export default AboutUs;
