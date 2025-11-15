import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";
import { errorMiddleware } from "./middlewares/index.js";

const app = express();

// CORS configuration: Allow credentials for HttpOnly cookies
app.use(cors({
  origin: process.env.CORS_ORIGIN || true, // Set specific origin in production
  credentials: true // Required for HttpOnly cookies
}));
app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("Monsoon Brew API Running"));
app.use("/api", routes);
// fallback
app.use((req, res) => res.status(404).json({ success: false, message: "Not found" }));

// error handler
app.use(errorMiddleware);
export default app;
