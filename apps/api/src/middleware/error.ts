import type { NextFunction, Request, Response } from "express";
import pino from "pino";

const logger = pino({ name: "glowcart-api" });

export function notFound(req: Request, res: Response) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
}

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  logger.error(error);
  res.status(500).json({ error: "Internal server error" });
}
