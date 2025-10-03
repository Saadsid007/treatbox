import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import foodRoutes from "./routes/foodRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import aboutRoutes from "./routes/aboutRoutes.js";
import configureCloudinary from "./config/cloudinary.js";


dotenv.config();
connectDB();
configureCloudinary();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // to handle large image data in requests

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/foods", foodRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/about", aboutRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
