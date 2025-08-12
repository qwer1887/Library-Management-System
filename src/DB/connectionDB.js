import mongoose from "mongoose";

export const checkConnectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to MongoDB successfully");
  } catch (err) {
    console.warn("MongoDB connection failed:", err.message);
    console.log("App will continue without database connection");
  }
};

export default checkConnectDB;
