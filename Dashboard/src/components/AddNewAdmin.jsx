import React, { useContext, useState } from 'react'
import { Context } from '../main';
import { Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AddNewAdmin = () => {
 const{isAuthenticated,setIsAuthenticated}=useContext(Context);
     const [firstName,setFirstName]=useState("");
     const [lastName,setLastName]=useState("");
     const [email,setEmail]=useState("");
     const [phone,setPhone]=useState("");
     const [nid,setNid]=useState("");
     const [dob,setDob]=useState("Patient");
      const[gender,setGender]=useState("");
     const [password,setPassword]=useState("");
     const navigateTo=useNavigate();
      const handleAddNewAdmin=async(e)=>{
        e.preventDefault();
        try {
      const response=await axios.post("http://localhost:5000/api/v1/user/admin/addnew",
         {firstName,lastName,email,phone,nid,dob,gender,password,role:"Admin"},
        {withCredentials:true,
          headers:
        {"Content-Type":"application/json"}},
       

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
      <div className="container form-component add-admin-form">
        <img src='/logo.png' alt='logo' className='logo'/>
      <h1 className='form-title'>ADD NEW ADMIN</h1>
  
      <form onSubmit={handleAddNewAdmin}><div>
        <input type="text" value={firstName} onChange={(e)=>setFirstName(e.target.value)} placeholder="First Name"/>
        <input type="text" value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Last Name"/>
        </div>
   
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
        
        
            <div style={{justifyContent:"center",alignItems:"center"}}>
            <button type="submit">ADD NEW ADMIN</button>
          </div>

      </form>
      
    </div>







    </section>

    </>
  )
}

export default AddNewAdmin;
