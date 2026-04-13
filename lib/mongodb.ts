import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URL!;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB connection error:", error);
  }
};