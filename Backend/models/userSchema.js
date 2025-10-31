import mongoose from "mongoose";    
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:[3,"First Name Must Contain At Least 3 Characters!"]
    },
      lastName:{
        type:String,
        required:true,
        minLength:[3,"Last Name Must Contain At Least 3 Characters!"]
    },
     email:{
        type:String,
        required:true,
        validate:[validator.isEmail,"Please Enter A Valid Email!"]
    },
      phone:{
        type:String,
        required:true,
        minLength:[10,"Phone Number Must Contain Exact 10 Digits!"],
        maxLength:[10,"Phone Number Must Contain Exact 10 Digits!"],
      },
        nid:{
            type:String,
            required:true,
            minLength:[10,"NID Must Contain Exact 10 Characters!"],
            maxLength:[10,"NID Must Contain Exact 10 Characters!"],
        },
        dob:{
            type:Date,
            required:[true, "Date of Birth is Required!"],

        },
        gender:{
            type:String,
            required:true,
            enum:["Male","Female","Other"],
        },
        address: {
  type: String,
  required: [true, "Address is required!"],
  minLength: [5, "Address must contain at least 5 characters"],
},

        password:{
            type:String,
            required:true,
            minLength:[8,"Password Must Contain At Least 8 Characters!"],
            select:false,
        },
        role:{
            type:String,
            enum:["Admin","Patient","Doctor"],
            required: [true, "Role is required!"],
        },
        doctorDepartment:{
            type:String,
        },
        docAvatar:{
            public_id:String,
            url:String,
        },
});
userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        next();
    }
    this.password= await bcrypt.hash(this.password,10);

});
userSchema.methods.comparePassword=async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password);
    
}
userSchema.methods.generateJsonWebToken=function(){
    return jwt.sign({id:this._id},process.env.JWT_SECRET_KEY,{ 
        expiresIn:process.env.JWT_EXPIRES,
});
};

export const User=mongoose.model("User",userSchema);