import mongoose from "mongoose";

async function connectDB() {
  const uri = "mongodb://localhost:27017/prep";
  return await mongoose.connect(uri);
}

export default connectDB;
