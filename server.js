
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db/connectdb.js";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import { swaggerLoader } from "./swagger/swagger.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Protected", user: req.user });
});

// swagger
swaggerLoader(app);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB BEFORE starting server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () =>
      console.log(
        `✅ Server running on port ${PORT} — http://localhost:${PORT}/api-docs`,
      ),
    );
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
