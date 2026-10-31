import mongoose from "mongoose";   
 const Userschema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:8,
    },
    gender:{
        required:true,
        type:String,
        enum:["male","female"]
    },
    profilePic:{
        type:String,
        default:"",
    },
},
 { timestamps: true }/* member since created at */
 );


 const User=mongoose.model("User",Userschema);
 export default User;