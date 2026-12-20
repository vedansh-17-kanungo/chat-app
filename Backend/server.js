import path from "path";
import express from "express";  
import dotenv from "dotenv";  
import cokkieParser from "cookie-parser"; 

import authroutes from "./routes/auth.routes.js"; 
import messageRoutes from "./routes/message.route.js";
import userRoutes from "./routes/user.routes.js";
import connecttomongodb from "../db/connecttomongodb.js";
import {app,server}from './soket/socket.js';

const port =process.env.PORT || 5000;
const __dirname = path.resolve();  /* to get the current directory path */


 dotenv.config();
 app.use(express.json());  /* to parse the incoming request body as JSON  from (req.body)*/
app.use(cokkieParser());  /* to parse the incoming request cookies from (req.cookies)*/

 app.use("/api/auth",authroutes);  
 app.use("/api/messages",messageRoutes);
 app.use("/api/users",userRoutes);


 app.use(express.static(path.join(__dirname,"/frontend/dist")));  /* to serve the static files from the build folder of the frontend */



app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});



 app.get("/",(req,res)=>{
    /* root route  http://localhost:5000/ */
    res.send("hola amigo");
 });

  server.listen(port,() =>  {
   connecttomongodb();
   console.log(`Server is running on port ${port}`)
 });