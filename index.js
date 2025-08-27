import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes.js";
import redirect from "./routes/redirect.js";
dotenv.config();
const app = express();
// CORS (frontend URL allow)
const corsOptions = {
  origin: process.env.CLIENT_URL || "*"
};
app.use(cors(corsOptions));
app.use(express.json());
// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));
// Routes
app.use("/api/url", urlRoutes);
app.use("/", redirect);
app.get("/health", (_req, res) => res.send("OK"));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
