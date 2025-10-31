import React, { useEffect, useState } from "react";
import axios from "axios";


const RecommendedDoctors = ({ patientAddress }) => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    if (!patientAddress) return;

    const fetchDoctors = async () => {
      try {
const { data } = await axios.post(
  "http://localhost:5000/api/v1/user/recommend",
  { address: patientAddress },
  { withCredentials: true }
);



        setDoctors(data.recommendedDoctors || []);
      } catch (error) {
        console.error("Error fetching recommended doctors:", error);
      }
    };

    fetchDoctors();
  }, [patientAddress]);

  if (!doctors.length) {
    return <p>No doctors found near your location.</p>;
  }

  return (
    <div className="recommended-doctors">
      <h3>Recommended Doctors Near You</h3>
      <div className="doctors-list">
        {doctors.map((doctor) => (
          <div key={doctor._id} className="doctor-card">
  <img
    src={doctor.docAvatar?.url || "/Images/default-doctor.png"}
    alt={doctor.firstName}
  />
  <div className="doctor-info">
    <h4>{doctor.firstName} {doctor.lastName}</h4>
    <p className="department">{doctor.doctorDepartment}</p>
    <p>{doctor.address}</p>
  </div>
</div>

        ))}
      </div>
    </div>
  );
};

export default RecommendedDoctors;
