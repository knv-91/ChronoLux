import dotenv from "dotenv";
dotenv.config();
console.log("ENV TEST:", process.env.RAZORPAY_KEY_ID);

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.js";
import contactRoutes from "./routes/contact.js";

import paypalRoutes from "./routes/paypal.js";

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/paypal", paypalRoutes);

// DB connect
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.listen(5000, ()=>console.log("Server running on port 5000"));