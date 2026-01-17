import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from "./src/config/db";
import authRoutes from "./src/routes/auth.route";
import leadRoutes from "./src/routes/lead.route";

const app = express();
const port = process.env.PORT || 8080;
//console.log("MongoDB URI: ", process.env.MONGO_URI);

// Connect to Database
connectDB();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
});