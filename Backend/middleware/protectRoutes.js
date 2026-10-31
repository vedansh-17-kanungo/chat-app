import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protectRoutes = async(req, res, next) => {
    try{
        const token = req.cookies.jwt;
        if(!token) {
            return res.status(401).json({ error: "Unauthorized access -> no token is provided" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if(!decoded) {
            return res.status(401).json({ error: "Unauthorized access -> invalid token" });
        }
        const user =await User.findById(decoded.userID).select("-password");
        if(!user) {
            return res.status(401).json({ error: "Unauthorized access -> user not found" });
        }
        req.user = user; /* attach the user ID to the request object for further use */
        next(); /* proceed to the next middleware or route handler */
    }
    catch(error){
        console.error("Error in protectRoutes middleware:", error.message);
        res.status(500).json({ error: "Internal server error" });
    }

}
export default protectRoutes;