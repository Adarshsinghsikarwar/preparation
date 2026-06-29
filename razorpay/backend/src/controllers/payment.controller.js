import crypto from "crypto";
import razorpayInstance from "../../config/razorpayConfig.js";

/**
 * Controller to create a new Razorpay Order.
 * This is called by the frontend before opening the Razorpay payment modal.
 */
export const createOrderController = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({
        success: false,
        message: "Amount is required",
      });
    }

    // Razorpay expects the amount in the smallest currency unit (paise for INR).
    // So we multiply the amount (in Rupees) by 100.
    const options = {
      amount: Number(amount) * 100, 
      currency: "INR",
      receipt: `receipt_${Date.now()}`, // Unique receipt ID
    };

    // Call Razorpay API to create the order
    const order = await razorpayInstance.orders.create(options);

    if (!order) {
      return res.status(500).json({
        success: false,
        message: "Failed to create order with Razorpay",
      });
    }

    // Return the order details to the frontend
    res.status(200).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error during order creation",
      error: error.message,
    });
  }
};

/**
 * Controller to verify the Razorpay Payment Signature.
 * This is called by the frontend after a successful payment transaction.
 */
export const verifyOrderController = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Missing payment details for verification",
      });
    }

    // Generate the expected signature using your secret key and the order ID + payment ID
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(sign.toString())
      .digest("hex");

    // Compare the expected signature with the one received from Razorpay
    if (razorpay_signature === expectedSign) {
      return res.status(200).json({
        success: true,
        message: "Payment verified successfully!",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature. Verification failed.",
      });
    }
  } catch (error) {
    console.error("Error verifying signature:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error during payment verification",
      error: error.message,
    });
  }
};
