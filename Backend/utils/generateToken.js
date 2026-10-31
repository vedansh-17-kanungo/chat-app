import jwt  from 'jsonwebtoken';
const  generateTokenAndSetCookie=(userID,res)=>{
    const token=jwt.sign({userID},process.env.JWT_SECRET,{ expiresIn: '15d' })

 res.cookie("jwt", token,{
    maxAge:15*24*60*60*1000, /* 15 days milliseconds */
    httpOnly:true, /* prevent xxs attacks  cross site scripting  attacks */
    expiresIn:'15d',
    samesite:"strict",/* csrf attacks  cross site  request forgery  attacks  */
    secure:process.env.NODE_ENV==="development"?true:false
 });
   
};
export default generateTokenAndSetCookie; 