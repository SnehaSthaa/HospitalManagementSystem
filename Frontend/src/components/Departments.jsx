import React from 'react'
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const Departments = () => {
  const departmentsArray=[
    {
      name:"Pediatrics",
      imageUrl:"/departments/pedia.jpg",
    },
    {
      name:"Orthopedics",
      imageUrl:"/departments/ortho.png",
    },
    {
      name:"Cardiology",
      imageUrl:"/departments/cardio.jpg",
    },
    {
      name:"Neurology",
      imageUrl:"/departments/neuro.jpeg",
    },
    {
      name:"Oncology",  
      imageUrl:"/departments/onco.jpg",
    },
    {
      name:"Radiology",
      imageUrl:"/departments/radio.jpeg",
    },
    {
      name:"Physical Therapy",
      imageUrl:"/departments/therapy.jpg",
    },
    {
      name:"Dermatology",
      imageUrl:"/departments/derma.jpg",
    },
    {
      name:"Gynecology",
      imageUrl:"/departments/gyne.jpg",
    },
    {
      name:"ENT",
      imageUrl:"/departments/ent.jpg",
    },
  ];
  
  const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};
  return (
    <div className='container departments'>
      <h2>Departments</h2>
      <Carousel responsive={responsive} removeArrowOnDeviceType={["medium","small"]}>
        {
          departmentsArray.map((depart,index)=>{
            return(
              <div className="card" key={index}>
                <div className="depart-name">{depart.name}</div>
                <img src={depart.imageUrl} alt={depart.name} />
              </div>
            )
          })
        }
  
</Carousel>


      
    </div>
  )
}

export default Departments
