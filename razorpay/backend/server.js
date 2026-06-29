import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import paymentRoutes from "./src/routes/payment.routes.js";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing (CORS) so React frontend can call this backend
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Mount the payment routes
// This means the endpoints will be:
// - POST http://localhost:5000/api/payment/order
// - POST http://localhost:5000/api/payment/verify
app.use("/api/payment", paymentRoutes);

// Simple health check route
app.get("/", (req, res) => {
  res.send("Razorpay Integration Backend is running!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});