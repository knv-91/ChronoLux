import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {type: String, required: true},
  email: { type: String, unique: true },
  password: String,
  mobile: String
});

export default mongoose.model("User", userSchema);