// @ts-nocheck
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
// Import routes
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
// import orderRoutes from "./routes/orders.js";  // Comment out if this doesn't exist yet

// Load environment variables FIRST
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`📦 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

// Create Express app
const app = express();
const PORT = process.env.PORT || 8000;

// Connect to database
connectDB();

// CORS Configuration - THIS IS CRITICAL
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, etc.)
    const allowedOrigins = [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:3001",
    ];

    // Allow requests with no origin (like Postman, mobile apps)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: [
    "Origin",
    "X-Requested-With",
    "Content-Type",
    "Accept",
    "Authorization",
    "Cache-Control",
    "Pragma",
  ],
  exposedHeaders: ["set-cookie"],
  preflightContinue: false,
  optionsSuccessStatus: 204,
};

// Apply CORS before other middleware
app.use(cors(corsOptions));

// Handle preflight requests explicitly
app.options("*", cors(corsOptions));

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  console.log("Origin:", req.get("Origin"));
  console.log("Headers:", req.headers.authorization ? "Has Auth" : "No Auth");
  next();
});

// Basic test route
app.get("/", (req, res) => {
  res.json({
    message: "Ecommerce API Server is running!",
    timestamp: new Date().toISOString(),
    cors: "enabled",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    cors: "working",
  });
});

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes);  // Uncomment when orders route exists

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err);

  // CORS errors
  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "CORS: Origin not allowed",
      origin: req.get("Origin"),
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Something went wrong"
        : err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: ["/api/auth", "/api/products", "/api/health"],
  });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`📡 CORS enabled for: http://localhost:3000`);
  console.log(`🔗 Test endpoint: http://localhost:${PORT}/api/health`);
});

export default app;
