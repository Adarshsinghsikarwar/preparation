import express from "express";
import { createOrderController, verifyOrderController } from "../controllers/payment.controller.js";

const router = express.Router();

// Route to create a new order
router.post("/order", createOrderController);

// Route to verify the payment signature
router.post("/verify", verifyOrderController);

export default router;
