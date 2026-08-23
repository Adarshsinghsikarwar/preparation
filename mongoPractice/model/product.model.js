import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  stock: Number,
  tags: [String],
  rating: [Number],
});

productSchema.post("save", function (next) {
  this.name = this.name.toUpperCase();
  next();
});

const Product = mongoose.model("Product", productSchema);

export default Product;
