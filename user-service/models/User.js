import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  profilePic: String
});

export default mongoose.model("User", userSchema);
