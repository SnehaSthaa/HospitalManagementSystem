import React, { useContext, useEffect, useState } from 'react'
import { Context } from '../main';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);
  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/v1/user/doctors",
          { withCredentials: true }
        );
        setDoctors(data.doctors);
      } catch (error) {
        toast.error(error.response?.data?.message || "Error fetching doctors");
      }
    };
    fetchDoctors();
  }, []);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <section className="page doctors">
      <h1>Doctors</h1>
      <div className="banner">
        {doctors && doctors.length > 0 ? (
          doctors.map((element) => (
            <div className="card" key={element._id}>
              <img 
                src={element.docAvatar?.url || "/docHolder.jpg"} 
                alt='Doctor Avatar' 
              />
              <h4>{`${element.firstName} ${element.lastName}`}</h4>
              <div className="details">
                <p>Email: <span>{element.email}</span></p>
                <p>Phone: <span>{element.phone}</span></p>
                <p>DOB: <span>{element.dob?.substring(0,10)}</span></p>
                <p>Department: <span>{element.doctorDepartment}</span></p>
                <p>NID: <span>{element.nid}</span></p>
                <p>Gender: <span>{element.gender}</span></p>
                <p>Address: <span>{element.address}</span></p> {/* New */}
              </div>
            </div>
          ))
        ) : (
          <h1>No Registered Doctors Found</h1>
        )}
      </div>
    </section>
  );
}

export default Doctor;
