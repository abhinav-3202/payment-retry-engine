import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config({path:'./.env'});

export const connectDB = async()=>{
    try{
        const connection = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB connected successfully`);
    }catch(error){
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
}