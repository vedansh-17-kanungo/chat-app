import mongoose from "mongoose";
const connecttomongodb = async () => {
     try{
        await mongoose.connect(process.env.MONGO_DB_URI)
        console.log("connected to mongoDB");
     }
     catch(error)
     {
        console.log("error while connecting to mongoDB",error.message);
     }
};
export default connecttomongodb;