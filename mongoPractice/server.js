import express from "express";
import dotenv from "dotenv/config";
import mongoose from "mongoose";
import Product from "./model/product.model.js";
import Student from "./model/student.model.js";

function connecDB() {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => {
      console.log(err);
    });
}

const app = express();
app.use(express.json());

connecDB();

// const newStudent = await Student.create({
//   name: "karan",
//   email: "karan@gmail.com",
//   age: 22,
//   city: "delhi",
//   hobbies: ["reading", "coding"],
//   scores: ["90", "80", "70"],
// });

// const newStudents = await Student.create([
//   { name: "Eraser", price: 10, category: "Stationery", stock: 1000 },
//   { name: "Sharpener", price: 15, category: "Stationery", stock: 800 },
// ]);

// const student = new Student({
//   name: "Vikas",
//   email: "vikas@gmail.com",
//   age: 22,
// });
// student.name = student.name.toUpperCase();
// await student.save();

// const newProducts = await Product.insertMany([
//   { name: "Charger", price: 300, category: "Electronics" },
//   { name: "Cable", price: 100, category: "Electronics" },
//   { name: "Adapter", price: 250, category: "Electronics" },
// ]);

// await Student.collection.insertOne({
//   name: "Rohit",
//   email: "rohit@gmail.com",
//   age: 22,
//   city: "delhi",
//   hobbies: ["reading", "coding"],
//   scores: ["90", "80", "70"],
// });

// await Product.insertMany(
//   [
//     { name: "P1", price: 10 },
//     { name: "P2", price: 20 },
//     { name: "Pen", price: 20 }, // ye fail hoga (agar duplicate)
//     { name: "P4", price: 40 },
//   ],
//   { ordered: false }
// ); // baaki sab insert honge, sirf failed wala skip

// const student = await Student.find({
//   name: { $regex: "Karan"   ,$options: "i" }, // case insensitive search
// });

// const product = await Product.find({ price: { $gt: 20 } });

// console.log(product);

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});
