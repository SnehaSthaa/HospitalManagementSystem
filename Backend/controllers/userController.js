import {catchAsyncErrors} from "../middlewares/catchAsyncErrors.js"
import ErrorHandler from "../middlewares/errorMiddleware.js"
import { User } from "../models/userSchema.js";
import {generateToken } from "../utils/jwtToken.js";
import cloudinary from "cloudinary";
import stringSimilarity from 'string-similarity';

export const patientRegister=catchAsyncErrors(async(req,res,next)=>{
    const{firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         nid,
         dob,
         address,
         role}=req.body;
    if(
        !firstName||
        !lastName||
        !email||
        !phone||
        ! password||
        !gender||
        ! nid||
        ! dob||
        !address||
        ! role
    ){
        return next (new ErrorHandler("Please Enter All Required Fields!",400));
    }
    let user=await User.findOne({email});
    if(user){
        
        return next (new ErrorHandler("User Already Registered",400));

    }
     user=await User.create({
        firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         nid,
         dob,
         address,
         role

     });
     generateToken(user,"Registered Successfully! Please Login to Continue.",200,res);
     
});
export const login=catchAsyncErrors(async(req,res,next)=>{
    const{email,password,confirmPassword,role}=req.body;
    if(!email|| !password|| !confirmPassword|| !role){
     return next(new ErrorHandler("Please Provide All Details!",400));
}
if(password!==confirmPassword){
    return next(new ErrorHandler("Password and Confirm Password Does Not Match!",400))}
    const user=await User.findOne({email}).select("+password");
    if(!user){
        return next(new ErrorHandler("Invalid Password Or Email!",400));
    }
    const isPasswordMatched=await user.comparePassword(password);
    if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid Password Or Email!",400));
    }
    if(role!==user.role){
        return next(new ErrorHandler("User With This Role Not Found",400));
    }
       generateToken(user,"User Login Successfully!",200,res);
});
export const addNewAdmin=catchAsyncErrors(async(req,res,next)=>{
    const{
        firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         nid,
         dob
    }=req.body;
    if(
        !firstName||
        !lastName||
        !email||
        !phone||
        ! password||
        !gender||
        ! nid||
        ! dob
    ){
        return next (new ErrorHandler("Please Enter All Required Fields!",400));
    }
    const isRegistered= await User.findOne({email}) ;
    if  (isRegistered){
        return next(new ErrorHandler(`${isRegistered.role} with This Email Already Exists!`,400));
    }
    const admin=await User.create({
        firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         dob,
         nid,
        role:"Admin",});
    res.status(201).json({
        success:true,
        message:"New Admin Registered Successfully",
 
    });

});
export const getAllDoctors=catchAsyncErrors(async(req,res,next)=>{
    const doctors=await User.find({role:"Doctor"});
    res.status(200).json({
        success:true,
        doctors,
    })
});
export const getUserDetails=catchAsyncErrors(async(req,res,next)=>
    {
        const user=req.user;
        res.status(200).json({
            success:true,
            user,
        });
    });
    export const logoutAdmin=catchAsyncErrors(async(req,res,next)=>{
        res.status(200).cookie("adminToken","",{
            httpOnly:true,
            expires:new Date(Date.now()),
        }).json({
            success:true,
            message:"User Logged Out Successfully!",
        });
    })
    export const logoutPatient=catchAsyncErrors(async(req,res,next)=>{
        res.status(200).cookie("patientToken","",{
            httpOnly:true,
            expires:new Date(Date.now()),
        }).json({
            success:true,
            message:"User Logged Out Successfully!",
        });
    });
    export const addNewDoctor=catchAsyncErrors(async(req,res,next)=>{
        if(!req.files|| Object.keys(req.files).length===0){
            return next(new ErrorHandler("Please Upload Doctor's Photo",400));
        }
        const{docAvatar}=req.files;
         const allowedFormats = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

        if(!allowedFormats.includes(docAvatar.mimetype)){
            return next(new ErrorHandler("Please Upload Image In Png, Jpeg, Jpg or Webp Format!",400));
        }
        const{firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         nid,
         dob,
        doctorDepartment ,address    }=req.body
        if(
            !firstName||
            !lastName||
            !email||
            !phone||
            ! password||
            !gender||
            ! nid||
            ! dob||
            !address||
            ! doctorDepartment
        ){
            return next (new ErrorHandler("Please Provide Full Details",400));
        }
        const isRegistered= await User.findOne({email}) ;
        if  (isRegistered){
            return next(new ErrorHandler(`${isRegistered.role} with This Email Already Exists!`,400));
        }
        const cloudinaryResponse=await cloudinary.uploader.upload(docAvatar.tempFilePath);
        if(!cloudinaryResponse||cloudinaryResponse.error){
            console.error( "Cloudinary Error :", cloudinaryResponse.error || "Unknown cloudinary error");

          
        }
        const doctor=await User.create({
           firstName,
        lastName,
        email,
        phone,
         password,
         gender,
         nid,
         dob,
        doctorDepartment ,address,role:"Doctor",
    docAvatar:{
        public_id:cloudinaryResponse.public_id,
        url:cloudinaryResponse.secure_url,
    }})
    res.status(200).json({
        success:true,
        message:"New Doctor Registered Successfully!",
    });

    });

export const getDoctorsCount = async (req, res) => {
  try {
    
    const totalDoctors = await User.countDocuments({ role: 'Doctor' });
    res.status(200).json({ success: true, totalDoctors });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
export const getRecommendedDoctors = catchAsyncErrors(async (req, res, next) => {
  const { address } = req.body; // get patient address from request body

  if (!address) {
    return next(new ErrorHandler("Patient address is required!", 400));
  }

  // Get all doctors
  const doctors = await User.find({ role: "Doctor" });

  // Filter doctors whose address contains the patient address
  const recommendedDoctors = doctors.filter(doc =>
    doc.address.toLowerCase().includes(address.toLowerCase())
  );

  res.status(200).json({
    success: true,
    recommendedDoctors,
  });
});