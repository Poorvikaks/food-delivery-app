import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/usereRoute.js";
import 'dotenv/config.js'

// app config
const app = express();
const port = 4000;

// middleware
app.use(express.json());
app.use(cors());

// Db connection
connectDB();

// API endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);

// API test route
app.get("/", (req, res) => {
  res.send("API working");
});

// start server
app.listen(port, () => {
  console.log(`server started on http://localhost:${port}`);
});
