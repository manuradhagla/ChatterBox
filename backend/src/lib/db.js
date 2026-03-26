import mangoose from 'mongoose';

export const connectDB = async() =>{
    try {
        await mangoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    }
    catch (error) {
        console.log("MongoDB connection failed", error);
    }
};