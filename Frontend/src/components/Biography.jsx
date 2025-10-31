import React from 'react'

const Biography = ({imageUrl}) => {
  return (
    <div className='container biography'>
      <div className="banner">
        <img src={imageUrl} alt='AboutImg'/>
      </div>
      <div className="banner">
        <p>Biography</p>
        <h2>About CareConnect</h2>
        <p>
          CareConnect is a digital healthcare platform dedicated to improving the way people
          access medical care. Our goal is to create a connected, reliable, and efficient
          system where patients and doctors can interact with ease.
        </p>
        <p>
          We provide online appointments, consultation options, and communication tools that
          empower patients to take control of their health from anywhere, at any time.
          Whether you’re booking your first visit or managing ongoing treatment, CareConnect
          ensures that care and convenience always go hand in hand.
        </p>
        <p>
          Our mission is simple — to empower your health through meaningful connections,
          making healthcare more accessible, transparent, and human.
        </p>
      </div>
    </div>
  )
}

export default Biography
