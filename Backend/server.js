const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDb = require("./config/db");

// ROUTES
const contactRoutes = require("./routes/contactRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const noticeRoutes = require("./routes/noticeBoxRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes")

dotenv.config();

const app = express();

// DB connection
connectDb();

// Middleware
app.use(express.json());

// CORS
const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman or server-to-server)
      if (!origin) return callback(null, true);

      if (allowedOrigins.indexOf(origin) === -1) {
        console.log("Blocked by CORS:", origin);
        return callback(new Error("Not allowed by CORS"));
      }

      return callback(null, true);
    },
    credentials: true,
  })
);


// Test route
app.get("/", (req, res) => {
  res.send("Server running successfully...");
});

// API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/appointment", appointmentRoutes);
app.use("/api", testimonialRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api", authRoutes);
app.use("/api", adminRoutes)

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
