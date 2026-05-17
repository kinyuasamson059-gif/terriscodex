import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./env.js";
import { adminRouter } from "./routes/admin.js";
import { aiRouter } from "./routes/ai.js";
import { authRouter } from "./routes/auth.js";
import { engagementRouter } from "./routes/engagement.js";
import { marketplaceRouter } from "./routes/marketplace.js";
import { ordersRouter } from "./routes/orders.js";
import { productsRouter } from "./routes/products.js";
import { servicesRouter } from "./routes/services.js";
import { errorHandler, notFound } from "./middleware/error.js";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(compression());
  app.use(cookieParser());
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan("combined"));
  app.use(rateLimit({ windowMs: 60_000, limit: 240, standardHeaders: true }));

  app.get("/health", (_req, res) => res.json({ status: "ok", service: "glowcart-api" }));
  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/products", productsRouter);
  app.use("/api/v1/services", servicesRouter);
  app.use("/api/v1/orders", ordersRouter);
  app.use("/api/v1/ai", aiRouter);
  app.use("/api/v1", engagementRouter);
  app.use("/api/v1/marketplace", marketplaceRouter);
  app.use("/api/v1/admin", adminRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
