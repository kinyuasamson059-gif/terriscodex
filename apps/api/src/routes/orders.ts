import { Router } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../db.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const ordersRouter = Router();

const checkoutSchema = z.object({
  items: z.array(z.object({ productId: z.string().uuid(), quantity: z.number().int().positive() })).min(1),
  shippingAddress: z.record(z.unknown()),
  paymentMethod: z.enum(["stripe", "apple_pay", "google_pay", "cash_on_delivery"]),
  couponCode: z.string().optional()
});

type CheckoutBody = z.infer<typeof checkoutSchema>;

ordersRouter.post("/checkout", authenticate, validate(checkoutSchema), async (req, res) => {
  const body = req.body as CheckoutBody;
  const products = await prisma.product.findMany({ where: { id: { in: body.items.map((item) => item.productId) } } });
  const lines = body.items.map((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) throw new Error("Product not found");
    if (product.stock < item.quantity) throw new Error(`${product.name} is out of stock`);
    return { product, quantity: item.quantity, unitPrice: product.price };
  });
  const subtotal = lines.reduce((sum: number, line) => sum + Number(line.unitPrice) * line.quantity, 0);
  const shippingTotal = subtotal > 75 ? 0 : 6.95;
  const taxTotal = subtotal * 0.0825;
  const grandTotal = subtotal + shippingTotal + taxTotal;

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        customerId: req.user!.id,
        subtotal,
        shippingTotal,
        taxTotal,
        grandTotal,
        shippingAddress: body.shippingAddress as Prisma.InputJsonValue,
        status: body.paymentMethod === "cash_on_delivery" ? "PROCESSING" : "PENDING",
        payment: {
          create: {
            provider: body.paymentMethod === "cash_on_delivery" ? "cod" : "stripe",
            method: body.paymentMethod,
            status: body.paymentMethod === "cash_on_delivery" ? "COD_PENDING" : "PENDING",
            amount: grandTotal
          }
        },
        items: {
          create: lines.map((line) => ({
            productId: line.product.id,
            quantity: line.quantity,
            unitPrice: line.unitPrice
          }))
        }
      },
      include: { items: true, payment: true }
    });
    for (const line of lines) {
      await tx.product.update({ where: { id: line.product.id }, data: { stock: { decrement: line.quantity } } });
    }
    return created;
  });

  req.app.get("io")?.to(`user:${req.user!.id}`).emit("order:update", order);
  req.app.get("io")?.emit("purchase:live", { orderId: order.id, total: order.grandTotal });
  res.status(201).json(order);
});

ordersRouter.get("/mine", authenticate, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { customerId: req.user!.id },
    include: { items: { include: { product: true } }, payment: true },
    orderBy: { createdAt: "desc" }
  });
  res.json(orders);
});

ordersRouter.patch("/:id/status", authenticate, authorize("SELLER", "ADMIN"), validate(z.object({ status: z.string() })), async (req, res) => {
  const order = await prisma.order.update({ where: { id: String(req.params.id) }, data: { status: req.body.status } });
  req.app.get("io")?.to(`user:${order.customerId}`).emit("order:update", order);
  res.json(order);
});
