import { Router } from "express";
import { serviceSchema } from "@glowcart/shared";
import { z } from "zod";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const servicesRouter = Router();

servicesRouter.get("/", async (req, res) => {
  const mode = req.query.mode ? String(req.query.mode) : undefined;
  const services = await prisma.service.findMany({
    where: mode ? { locationMode: mode as never } : undefined,
    include: { provider: { select: { id: true, name: true, avatarUrl: true } }, category: true },
    orderBy: [{ rating: "desc" }, { createdAt: "desc" }],
    take: 40
  });
  res.json(services);
});

servicesRouter.post("/", authenticate, authorize("PROVIDER", "ADMIN"), validate(serviceSchema), async (req, res) => {
  const service = await prisma.service.create({
    data: {
      ...req.body,
      slug: `${req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
      providerId: req.user!.id,
      availability: { weekly: [], blackoutDates: [] },
      portfolio: []
    }
  });
  res.status(201).json(service);
});

servicesRouter.post("/:id/book", authenticate, validate(z.object({
  startsAt: z.string().datetime(),
  notes: z.string().optional(),
  address: z.record(z.unknown()).optional()
})), async (req, res) => {
  const service = await prisma.service.findUnique({ where: { id: String(req.params.id) } });
  if (!service) return res.status(404).json({ error: "Service not found" });

  const startsAt = new Date(req.body.startsAt);
  const endsAt = new Date(startsAt.getTime() + service.durationMinutes * 60_000);
  const booking = await prisma.booking.create({
    data: {
      customerId: req.user!.id,
      providerId: service.providerId,
      serviceId: service.id,
      startsAt,
      endsAt,
      notes: req.body.notes,
      address: req.body.address,
      total: service.price
    }
  });
  req.app.get("io")?.to(`user:${service.providerId}`).emit("booking:new", booking);
  res.status(201).json(booking);
});
