import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config.js";
import authRoutes from "./routes/auth.js";
import groupRoutes from "./routes/groups.js";
import insightRoutes from "./routes/insights.js";
import paymentRoutes from "./routes/payments.js";
import smsRoutes from "./routes/sms.js";
import splitRoutes from "./routes/splits.js";
import transactionRoutes from "./routes/transactions.js";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 250
  })
);

app.use("/api/payments/webhook", express.raw({ type: "application/json" }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/splits", splitRoutes);
app.use("/api/insights", insightRoutes);
app.use("/api/sms", smsRoutes);
app.use("/api/payments", paymentRoutes);

app.listen(env.PORT, () => {
  console.log(`API running on port ${env.PORT}`);
});
