import razorpay from "razorpay";
import dotenv from "dotenv";

// Load environment variables immediately to ensure process.env is populated before instantiating Razorpay
dotenv.config();

const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

export default razorpayInstance;