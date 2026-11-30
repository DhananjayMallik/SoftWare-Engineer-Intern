import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dbConnection from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js";
import loanRoutes from './routes/loanRoutes.js';
import userRoutes from "./routes/userRoutes.js";
dotenv.config();
dbConnection();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Base Api
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Library Management Backend is running!",
  });
});

const PORT = process.env.PORT || 5000;

app.use("/api/books", bookRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/users", userRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
