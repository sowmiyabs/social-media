import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import authRoutes from "./Routers/auth.js";
import postRoutes from "./Routers/post.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../../.env') });

const app = express();
app.use(express.json());
app.use(cors());

// Try to connect to MongoDB but continue if it fails
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log("MongoDB Connection Error:", err.message));
}

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.listen(5000, ()=>console.log("Server running on port 5000"));

