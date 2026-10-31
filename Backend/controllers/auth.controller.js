import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateTokenAndSetCookie from "../utils/generateToken.js";

export const signup =  async(req, res) => {
   try{
         const {fullName,username,password,confirmPassword,gender } = req.body;


         if(password !== confirmPassword){
            return res.status(400).json({message:"password and confirm password does not match"});
         }
         const existinguser = await User.findOne({username});

         if(existinguser){
            return res.status(400).json({error:"user  already exists"});
         }

         /* HASH THE PASSWORD HERE */
         const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
         /* URL FOR AVATAR Boys:  https://avatar.iran.liara.run/public/boy?username=<value>
Girls: https://avatar.iran.liara.run/public/girl?username=<value>  */
        const boyprofilePic=`https://avatar.iran.liara.run/public/boy?username=${username}`
        const girlprofilePic=`https://avatar.iran.liara.run/public/girl?username=${username}`
        const newuser = new User ({ 
            fullName :fullName,
            username:username,
            password:hashedPassword,
            gender:gender,
            profilePic:gender==="male"?boyprofilePic:girlprofilePic
        })
      if(newuser)/* generate jwt token here */
        {
            generateTokenAndSetCookie(newuser._id,res);
          await newuser.save();
        res.status(201).json({_id:newuser._id,username:newuser.username,fullName:newuser.fullName,profilePic:newuser.profilePic});
      }
      else{
        res.status(400).json({error:"invalid user data"});
      }
   }
   catch(err){
    console.log("error while signup",err.message)
    res.status(500).json({error:"internal server error"});

   }
};

export const login =  async (req, res) => {
   try{
      const {username,password} = req.body;
      const user = await User.findOne({username});
      const isPasswordCorrect =  await bcrypt.compare(password,user?.password || "");

      if(!user || !isPasswordCorrect){ 
      return res.status(400).json({error:"invalid username or password"}); 
      }

      generateTokenAndSetCookie(user._id,res);
      res.status(200).json({_id:user._id,username:user.username,fullName:user.fullName,profilePic:user.profilePic});
   }
   catch(error){
      console.log("error while login",err.message)
    res.status(500).json({error:"internal server error"});
   }

};

export const logout = async (req, res) => {
   try{
    res.clearCookie("jwt","",{maxAge:0});
    res.status(200).json({message:"logout successful"});
   }
   catch(error){
     console.log("error while logout",err.message)
    res.status(500).json({error:"internal server error"});
   }

};