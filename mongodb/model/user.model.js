import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    city: { type: String, required: true, trim: true },
    skills: [{ type: String }],
    isActive: { type: Boolean, default: true },
    salary: { type: Number, min: 0 },
    createdAt: { type: Date, required: true },
    orders: [{ type: Number, ref: "orders" }],
  },
  { versionKey: false }
);
const userModel = mongoose.model("users", userSchema);
export default userModel;
