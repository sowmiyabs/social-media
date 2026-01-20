import express from "express";
import Post from "../models/post.js";

const router = express.Router();

router.post("/", async (req,res)=>{
  try {
    const post = new Post(req.body);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

router.get("/", async (req,res)=>{
  try {
    res.json(await Post.find().sort({createdAt:-1}));
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

router.put("/like/:id", async (req,res)=>{
  try {
    const post = await Post.findById(req.params.id);
    post.likes.push(req.body.userId);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

router.post("/comment/:id", async (req,res)=>{
  try {
    const post = await Post.findById(req.params.id);
    post.comments.push(req.body);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

export default router;
