import app from "./src/app.js";
import dotenv from "dotenv";
import { User } from "./src/models/user.model.js";
import { category } from "./src/models/category.model.js";
import { Product } from "./src/models/product.model.js";
import { Order } from "./src/models/order.model.js";
dotenv.config();
import mongoose from "mongoose";

const connectionString =
  process.env.MONGO_URI || "mongodb://localhost:27017/mongoPractice";

function connectDB() {
  mongoose
    .connect(connectionString)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => {
      console.error("MongoDB connection error:", err);
    });
}
connectDB();

// const user = new User({
//   name: "Test User",
//   email: "test@mail.com",
//   age: 22,
//   city: "Gwalior",
// });
// await user.save();
// await User.create({ name: 'New User', email: 'new@mail.com', age: 25 });
// await Category.insertMany(categories);
// await Product.insertMany(products, { ordered: false });
// await Product.create([{ name: 'Sample', category: catId, price: 100 }]);

// await User.find()
// await Product.find({price : {$gt : 1000}})
// await Product.find({ price: { $gt: 500, $lt: 1000 } });
// await Order.find({ status: { $ne: "cancelled" } });
// await Product.find({ tags: { $in: ["wireless", "audio"] } });
// await User.find({ city: { $nin: ["Delhi", "Indore"] } });
// await Product.find({ $and: [{ price: { $gt: 500 } }, { stock: { $gt: 0 } }] });
// await User.find({ $or: [{ city: "Gwalior" }, { role: "admin" }] });
// await Product.find({ rating: { $exists: true } });
// 26. Nested field query (subdocument ke andar)
// await Order.find({ 'items.quantity': { $gt: 2 } });
// await Product.find({ name: { $regex: "phone", $options: "i" } });
// 29. $all - array me sab values hone chahiye
// await Product.find({ tags: { $all: ['gadget', 'wireless'] } });
// await User.find({}, "name email");
// await User.find({}, "-password -__v");
// await Product.find().select("name price  -_id");
// await Product.find().sort({ price: -1 });
// await Product.find().limit(5);
// await Product.find().skip(5);
// await Product.find().count(5);
// await Product.countDocuments({stock : {$gt : 0}})
// 40. distinct() - unique values nikalna
// await Product.distinct('category');


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
