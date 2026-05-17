import { Router } from "express";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(authenticate, authorize("ADMIN", "SUPER_ADMIN"));

adminRouter.get("/overview", async (_req, res) => {
  const [users, products, pendingProducts, reviews, orders] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.product.count({ where: { moderationStatus: "PENDING" } }),
    prisma.review.count({ where: { moderationStatus: "PENDING" } }),
    prisma.order.count()
  ]);
  res.json({
    users,
    products,
    pendingProducts,
    pendingReviews: reviews,
    orders,
    fraudRiskScore: 12,
    platformTakeRate: 13.5
  });
});

adminRouter.patch("/products/:id/moderation/:status", async (req, res) => {
  const status = req.params.status.toUpperCase();
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data: { moderationStatus: status as never }
  });
  await prisma.auditLog.create({
    data: {
      actorId: req.user!.id,
      action: "PRODUCT_MODERATION",
      entity: "Product",
      entityId: product.id,
      after: { moderationStatus: status }
    }
  });
  res.json(product);
});
