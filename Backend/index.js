import express from "express";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import router from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();


app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    
}));
app.use(cookieParser());
app.use('/api', router);

app.get("/", (req, res) => {
    res.send("Hello World!");
});


app.listen(process.env.PORT, () => {
    connectDB();
    console.log(`Server is running on port ${process.env.PORT}`);
});