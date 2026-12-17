import mongoose from "mongoose";


const connectDB = async (env) => {
    console.log("URL from env:", env.MONGODB_URL);
    try {
        await mongoose.connect(`${env.MONGODB_URL}`)
        console.log("Connected")
    } catch (error) {
        console.error("Mongoose connection error ",error)
        throw error;
    }
};

export default connectDB;