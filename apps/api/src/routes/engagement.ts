import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const engagementRouter = Router();

engagementRouter.post("/reviews", authenticate, validate(z.object({
  productId: z.string().uuid().optional(),
  serviceId: z.string().uuid().optional(),
  rating: z.number().int().min(1).max(5),
  body: z.string().min(8),
  images: z.array(z.string().url()).default([])
})), async (req, res) => {
  const flagged = /(counterfeit|abuse|hate|scam)/i.test(req.body.body);
  const review = await prisma.review.create({
    data: {
      ...req.body,
      userId: req.user!.id,
      moderationStatus: flagged ? "FLAGGED" : "PENDING",
      sentiment: { aiScore: flagged ? 0.22 : 0.82 }
    }
  });
  res.status(201).json(review);
});

engagementRouter.get("/notifications", authenticate, async (req, res) => {
  const notifications = await prisma.notification.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: "desc" },
    take: 50
  });
  res.json(notifications);
});

engagementRouter.post("/notifications/broadcast", authenticate, authorize("ADMIN"), validate(z.object({
  title: z.string(),
  body: z.string(),
  type: z.string().default("MARKETING")
})), async (req, res) => {
  const users = await prisma.user.findMany({ select: { id: true } });
  await prisma.notification.createMany({
    data: users.map((user) => ({ userId: user.id, title: req.body.title, body: req.body.body, type: req.body.type }))
  });
  req.app.get("io")?.emit("notification:broadcast", req.body);
  res.json({ sent: users.length });
});

engagementRouter.post("/chats", authenticate, validate(z.object({ participantId: z.string().uuid(), topic: z.string().optional() })), async (req, res) => {
  const chat = await prisma.chat.create({
    data: {
      topic: req.body.topic,
      participants: { create: [{ userId: req.user!.id }, { userId: req.body.participantId }] }
    },
    include: { participants: true }
  });
  res.status(201).json(chat);
});

engagementRouter.post("/chats/:chatId/messages", authenticate, validate(z.object({ body: z.string().min(1), mediaUrl: z.string().url().optional() })), async (req, res) => {
  const chatId = String(req.params.chatId);
  const message = await prisma.message.create({
    data: { chatId, senderId: req.user!.id, body: String(req.body.body), mediaUrl: req.body.mediaUrl as string | undefined }
  });
  req.app.get("io")?.to(`chat:${chatId}`).emit("chat:message", message);
  res.status(201).json(message);
});

engagementRouter.post("/affiliate/links", authenticate, authorize("INFLUENCER", "ADMIN"), validate(z.object({ productId: z.string().uuid(), code: z.string().min(3) })), async (req, res) => {
  const profile = await prisma.affiliateProfile.findFirst({ where: { userId: req.user!.id } });
  if (!profile) return res.status(404).json({ error: "Affiliate profile required" });
  const link = await prisma.affiliateLink.create({
    data: { profileId: profile.id, productId: req.body.productId, code: req.body.code }
  });
  res.status(201).json(link);
});

engagementRouter.get("/payments/config", authenticate, (_req, res) => {
  res.json({
    providers: ["stripe", "apple_pay", "google_pay", "cash_on_delivery"],
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? null,
    note: "Use backend Stripe PaymentIntent creation in production before confirming cards client-side."
  });
});
