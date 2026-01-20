import mongoose from "mongoose";

export default mongoose.model("Post", new mongoose.Schema({
  userId: String,
  text: String,
  likes: [String],
  comments: [{ userId: String, text: String }],
  createdAt: { type: Date, default: Date.now }
}));
