import React, { useContext, useState } from 'react'
import { Context } from '../main';
import { Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddNewDoctor = () => {
 const{isAuthenticated,setIsAuthenticated}=useContext(Context);
     const [firstName,setFirstName]=useState("");
     const [lastName,setLastName]=useState("");
     const [email,setEmail]=useState("");
     const [phone,setPhone]=useState("");
     const [nid,setNid]=useState("");
     const [dob,setDob]=useState("Patient");
      const[gender,setGender]=useState("");
     const [password,setPassword]=useState("");
     const [address,setAddress]=useState("")
      const [doctorDepartment, setDoctorDepartment]=useState("");
      const[docAvatar,setDocAvatar]=useState("");
      const [docAvatarPreview,setDocAvatarPreview]=useState("");
      const departmentArray=[
        "Cardiology",
        "Neurology",
        "Orthopedics",
        "Pediatrics",
        "Dermatology",
        "Gynecology",
        "Oncology", 
        "Radiology",
        "ENT",
        "PhysicalTherapy"
    ];
     const navigateTo=useNavigate();
     const handleAvatar=async(e)=>{
      const file=e.target.files[0];
      const reader=new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend=()=>{
        setDocAvatarPreview(reader.result);
        setDocAvatar(file);
      };
     };
      const handleAddNewDoctor=async(e)=>{
        e.preventDefault();
        try {
            
          const formData= new FormData();
          formData.append("firstName",firstName);
          formData.append("lastName",lastName);
          formData.append("email",email);
          formData.append("phone",phone);
          formData.append("nid",nid);
          formData.append("dob",dob);
          formData.append("gender",gender);
          formData.append("password",password);
          formData.append("doctorDepartment",doctorDepartment);
          formData.append("docAvatar",docAvatar);
          formData.append("address", address);

        

      const response=await axios.post("http://localhost:5000/api/v1/user/doctor/addnew",
         formData,
        {withCredentials:true,
          headers:
        {"Content-Type":"multipart/form-data"}},
       

      );
      toast.success(response.data.message);
      setIsAuthenticated(true);
      navigateTo("/");

      
      
    } catch (error) {
      toast.error(error.response.data.message);
      
    };
  }


  if(!isAuthenticated){
      return <Navigate to={"/login"} />;
     }






  return (
    <>
    <section className='page'>
      <div className="container form-component add-doctor-form">
        <img src='/logo.png' alt='logo' className='logo'/>
      <h1 className='form-title'>REGISTER A NEW DOCTOR</h1>
  
      <form onSubmit={handleAddNewDoctor}>
        <div className="first-wrapper">
          <div className="avatar-upload">
  <img
    src={docAvatarPreview ? docAvatarPreview : "/docHolder.jpg"}
    alt="Doctor Avatar"
  />
  <label htmlFor="docAvatar" className="upload-btn">
    Choose Profile Photo
  </label>
  <input
    type="file"
    id="docAvatar"
    accept="image/*"
    onChange={handleAvatar}
    style={{ display: "none" }}
  />
</div>

          <div>
             <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)} placeholder="First Name"/>
             <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Last Name"/>
                
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email"/>
              <input type="number" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone Number"/>
        
        
              <input type="number" value={nid} onChange={(e)=>setNid(e.target.value)} placeholder="NID Number"/>
              <input type="date" value={dob} onChange={(e)=>setDob(e.target.value)} placeholder="Date of Birth"/>
              <select value={gender} onChange={(e)=>setGender(e.target.value)}>
              <option value="">Select Gender</option> 
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
             </select>
             <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
             <select value={doctorDepartment} onChange={(e)=>setDoctorDepartment(e.target.value)} placeholder="Doctor Department">
            <option value="">Select Department</option>
            {departmentArray.map((element,index)=>{
              return (
              <option key={index} value={element}>{element}</option>
            )
          })
            }


             </select>
             <input 
  type="text" 
  placeholder="Address" 
  value={address} 
  onChange={(e) => setAddress(e.target.value)} 
  required 
/>

             <button type="submit">Register New Doctor</button>


          </div>
        </div>
       

        
        
            

      </form>
      
    </div>







    </section>

    </>
  )
}

export default AddNewDoctor;
