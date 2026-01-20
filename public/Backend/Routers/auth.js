import express from "express";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req,res)=>{
  try {
    const hash = await bcrypt.hash(req.body.password,10);
    const user = new User({...req.body,password:hash});
    await user.save();
    res.json("Registered");
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

router.post("/login", async (req,res)=>{
  try {
    const user = await User.findOne({email:req.body.email});
    if(!user) return res.status(400).json("User not found");

    const valid = await bcrypt.compare(req.body.password,user.password);
    if(!valid) return res.status(400).json("Wrong password");

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET);
    res.json({token,user});
  } catch (err) {
    res.status(500).json({error: err.message});
  }
});

export default router;
