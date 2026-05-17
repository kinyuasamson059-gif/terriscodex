import { Router } from "express";
import { z } from "zod";
import { productSchema } from "@glowcart/shared";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const productsRouter = Router();

productsRouter.get("/", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const take = Math.min(Number(req.query.take ?? 20), 60);
  const q = String(req.query.q ?? "");
  const category = String(req.query.category ?? "");
  const where = {
    moderationStatus: "APPROVED" as const,
    ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" as const } }, { tags: { has: q } }] } : {}),
    ...(category ? { category: { slug: category } } : {})
  };
  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { brand: true, category: true, variants: true },
      orderBy: [{ isFlashSale: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * take,
      take
    }),
    prisma.product.count({ where })
  ]);
  res.json({ items, page, total, hasMore: page * take < total });
});

productsRouter.get("/trending", async (_req, res) => {
  const products = await prisma.product.findMany({
    where: { moderationStatus: "APPROVED" },
    include: { brand: true },
    orderBy: [{ reviewCount: "desc" }, { rating: "desc" }],
    take: 12
  });
  res.json(products);
});

productsRouter.get("/:slug", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: String(req.params.slug) },
    include: { brand: true, category: true, variants: true, reviews: { take: 8, orderBy: { createdAt: "desc" } } }
  });
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

productsRouter.post("/", authenticate, authorize("SELLER", "ADMIN"), validate(productSchema), async (req, res) => {
  const product = await prisma.product.create({
    data: {
      ...req.body,
      sellerId: req.user!.id,
      price: req.body.price,
      compareAtPrice: req.body.compareAtPrice,
      ingredients: [],
      moderationStatus: req.user!.roles.includes("ADMIN") ? "APPROVED" : "PENDING"
    }
  });
  res.status(201).json(product);
});

productsRouter.patch("/:id/inventory", authenticate, authorize("SELLER", "ADMIN"), validate(z.object({ stock: z.number().int().min(0) })), async (req, res) => {
  const product = await prisma.product.update({
    where: { id: String(req.params.id) },
    data: { stock: req.body.stock }
  });
  req.app.get("io")?.emit("inventory:update", { productId: product.id, stock: product.stock });
  res.json(product);
});
