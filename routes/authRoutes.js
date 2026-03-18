import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" } );

    const hashedPass = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPass,
    });

    await user.save();

    return res.status(200).json({
      message: "Registered successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      }
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// LOGIN (name + password)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login body:", req.body);

    // check if user exists
    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    // compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Incorrect password" });

    // token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d"  }
    );

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});


export default router;
