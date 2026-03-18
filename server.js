import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoute from "./routes/productRoute.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

import fs from "fs";
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

app.use("/api/products", productRoute);

app.use("/api/auth" , authRoutes);

app.use("/uploads", express.static("uploads"));


const port = process.env.PORT 
app.listen(port, () => console.log("Server running on port 5000"));
