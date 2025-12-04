require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");

const app = express();
const port = process.env.PORT || 4000;

// MongoDB URI from .env
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/vitalsync";

// Middleware
app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect(mongoURI);
    console.log("🚀 Connected to MongoDB");
  }
  catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // Stop server if DB connection fails
  }
}

connectDB();

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: Date.now() });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Example protected route
app.get("/api/me", auth(), async (req, res) => {
  res.json({
    id: req.user.id,
    role: req.user.role
  });
});

const doctorRoutes = require("./routes/doctor");
const patientRoutes = require("./routes/patient");
const assignRoutes = require("./routes/assign");

app.use("/api/doctor", doctorRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/assign", assignRoutes);


// Start the server
app.listen(port, () => {
  console.log(`🔥 Server running on http://localhost:${port}`);
});
