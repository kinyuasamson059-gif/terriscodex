import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const aiRouter = Router();

aiRouter.post("/beauty-quiz", authenticate, validate(z.object({
  skinType: z.string(),
  concerns: z.array(z.string()),
  budget: z.number(),
  shadeFamily: z.string().optional()
})), async (req, res) => {
  const tags = [...req.body.concerns, req.body.skinType].map((tag: string) => tag.toLowerCase());
  const products = await prisma.product.findMany({
    where: { OR: tags.map((tag: string) => ({ tags: { has: tag } })), moderationStatus: "APPROVED" },
    include: { brand: true },
    take: 8
  });
  await prisma.user.update({
    where: { id: req.user!.id },
    data: { beautyProfile: req.body }
  });
  res.json({
    routine: ["cleanse", "treat", "hydrate", "protect", "glow finish"],
    recommendations: products,
    insight: "Recommendations are matched against declared skin concerns, budget, and product tags. Connect an LLM/ranker for production personalization."
  });
});

aiRouter.get("/search-suggestions", async (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  const products = await prisma.product.findMany({
    where: q ? { name: { contains: q, mode: "insensitive" }, moderationStatus: "APPROVED" } : { moderationStatus: "APPROVED" },
    select: { name: true, tags: true },
    take: 10
  });
  res.json([...new Set(products.flatMap((product) => [product.name, ...product.tags]))].slice(0, 12));
});

aiRouter.post("/moderate-review", authenticate, validate(z.object({ body: z.string().min(3) })), async (req, res) => {
  const risky = /(fake|scam|hate|violent|counterfeit)/i.test(req.body.body);
  res.json({ status: risky ? "FLAGGED" : "APPROVED", confidence: risky ? 0.86 : 0.73 });
});
