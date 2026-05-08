import express from "express";
import userModel from "./model/user.model.js";
import orderModel from "./model/order.model.js";
import connectDB from "./db.js";

const app = express();
app.use(express.json());

app.get("/users", async (req, res) => {
  try {
    const users = await userModel.aggregate([
      { $group: {_id: null, avgSalary: { $avg: "$salary" } } },
    ]);
    res.json({
      users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get("/orders", async (req, res) => {
  try {
    const users = await orderModel.find({ quantity: { $gt: 2 } });

    res.json({
      users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
