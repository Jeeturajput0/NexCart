require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/auth", require("./routes/authRoute"));
app.use("/api/admin", require("./routes/protect.routes"));

app.use((error, req, res, next) => {
  if (error instanceof require("multer").MulterError) {
    return res.status(400).json({ success: false, message: error.message });
  }
  if (error) return res.status(400).json({ success: false, message: error.message || "Request failed" });
  return next();
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
