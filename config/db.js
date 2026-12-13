import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const mongoURi = process.env.MONGO_URI;




const connectDB = async()=>{
    try {
        await mongoose.connect(mongoURi);
        console.log("DB connected Successfully");
        
    } catch (error) {
        console.log("Something went wrong! DB is not connected");
        
    }
}

export default connectDB;