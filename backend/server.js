import express from "express";
import "dotenv/config";

import connectDatabase from "./config/db.js";
import visitorRouter from "./routes/visitor.routes.js";
import aiRouter from "./routes/ai.routes.js";
import emailRouter from "./routes/email.routes.js";
import cors from "cors";
import { ur } from "zod/v4/locales";

const port = process.env.PORT;
const allowedOrigins = process.env.FRONTEND_URLS.split(",").map((url) => url.trim());

const app = express();

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.set("trust proxy", true);       // Trust the proxy to get the correct client IP address
app.use(express.json());

// Routes
app.use("/api/v1/visitors", visitorRouter);
app.use("/api/v1/ai", aiRouter);
app.use("/api/v1/email", emailRouter);

app.get('/', (req, res) => {
  res.status(200).send('Portfolio backend is running 🚀');
});

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(port, () => {
      console.log(`Server is listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();