import mongoose from "mongoose";

export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"Doctor_Appointment_Booking"
    }).then(()=>{
        console.log("Connected to Database");
    }).catch(err=>{
        console.log(`Some error occured while connecting to database:${err}`)
    })
}