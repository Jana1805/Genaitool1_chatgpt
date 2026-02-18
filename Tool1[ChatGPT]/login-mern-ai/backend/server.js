const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");              // ✅ ADD THIS
const connectDB = require("./config/db");
const { errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();
connectDB();

const app = express();

// ✅ ENABLE CORS (IMPORTANT)
app.use(cors({
  origin: "http://localhost:5173", // frontend URL (Vite)
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Body parser
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

// Error handling middleware (ALWAYS last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);