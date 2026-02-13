import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { connectDB } from "./config/db.js";
import cardsRoutes from "./routes/cardsroutes.js";

const app = express();

app.use(express.json());   // ✅ MUST be here

connectDB();

app.use("/api/cards", cardsRoutes);  // ✅ AFTER middleware

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});