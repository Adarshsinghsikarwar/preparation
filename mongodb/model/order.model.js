import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    _id: { type: Number, required: true },
    userId: { type: Number, ref: "users", required: true },
    product: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    orderDate: { type: Date, required: true },
  },
  { versionKey: false }
);

const orderModel = mongoose.model("orders", orderSchema);
export default orderModel;
