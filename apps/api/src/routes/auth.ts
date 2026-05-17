import { Router } from "express";
import bcrypt from "bcryptjs";
import { loginSchema, registerSchema } from "@glowcart/shared";
import { prisma } from "../db.js";
import { signAccessToken, signRefreshToken } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const authRouter = Router();

authRouter.post("/register", validate(registerSchema), async (req, res) => {
  const { name, email, password, role } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ error: "Email already registered" });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, roles: [role], wallet: { create: { ledger: [] } } },
    select: { id: true, name: true, email: true, roles: true, avatarUrl: true }
  });
  const tokenUser = { id: user.id, email: user.email, roles: user.roles };
  res.status(201).json({
    user,
    accessToken: signAccessToken(tokenUser),
    refreshToken: signRefreshToken(tokenUser)
  });
});

authRouter.post("/login", validate(loginSchema), async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user?.passwordHash) return res.status(401).json({ error: "Invalid credentials" });
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const tokenUser = { id: user.id, email: user.email, roles: user.roles };
  res.json({
    user: { id: user.id, name: user.name, email: user.email, roles: user.roles, avatarUrl: user.avatarUrl },
    accessToken: signAccessToken(tokenUser),
    refreshToken: signRefreshToken(tokenUser)
  });
});

authRouter.get("/oauth/:provider", (_req, res) => {
  res.json({
    message: "OAuth handoff placeholder",
    providers: ["google", "apple", "facebook"],
    next: "Wire Passport/Auth.js strategy callbacks for production credentials."
  });
});
