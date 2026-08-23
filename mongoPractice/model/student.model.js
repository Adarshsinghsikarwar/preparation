import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  city: String,
  hobbies: [String],
  scores: [String],
});

studentSchema.pre("save", function (next) {
  this.name = this.name.toUpperCase();
  next();
});

const Student = mongoose.model("Student", studentSchema);
export default Student;
