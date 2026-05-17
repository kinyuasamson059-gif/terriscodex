import { Router } from "express";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";

export const marketplaceRouter = Router();

marketplaceRouter.get("/feed", async (_req, res) => {
  const products = await prisma.product.findMany({
    where: { moderationStatus: "APPROVED" },
    include: { brand: true },
    orderBy: [{ isFlashSale: "desc" }, { createdAt: "desc" }],
    take: 20
  });
  res.json(products.map((product, index) => ({
    id: `feed-${product.id}`,
    type: index % 4 === 0 ? "video-review" : "product",
    product,
    creator: index % 3 === 0 ? "Glow Muse" : "Editorial",
    engagement: { likes: 1200 + index * 83, comments: 80 + index * 7 }
  })));
});

marketplaceRouter.get("/analytics/overview", authenticate, authorize("SELLER", "INFLUENCER", "ADMIN"), async (_req, res) => {
  const [orders, products, bookings] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.booking.count()
  ]);
  res.json({
    gmv: 284930,
    revenue: 42680,
    conversionRate: 6.8,
    retention: 42.5,
    cac: 18.4,
    orders,
    products,
    bookings,
    topInfluencers: ["Maya Glow", "Nude Edit", "Skin Lab"],
    bestSellers: ["Glass Skin Serum", "Velvet Matte Lip Kit"]
  });
});

marketplaceRouter.get("/creator/:handle", async (req, res) => {
  const profile = await prisma.affiliateProfile.findUnique({
    where: { handle: req.params.handle },
    include: { user: true, links: { include: { product: { include: { brand: true } } } } }
  });
  if (!profile) return res.status(404).json({ error: "Creator not found" });
  res.json(profile);
});
