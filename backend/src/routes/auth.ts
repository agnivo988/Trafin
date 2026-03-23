import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { validate } from "../middleware/validate.js";
import { signToken } from "../utils/auth.js";

const router = Router();

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

router.post("/signup", validate(signupSchema), async (request, response) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: request.body.email }
  });

  if (existingUser) {
    return response.status(409).json({ message: "Email already in use" });
  }

  const password = await bcrypt.hash(request.body.password, 12);
  const user = await prisma.user.create({
    data: {
      ...request.body,
      password
    }
  });

  return response.status(201).json({
    token: signToken(user.id),
    user
  });
});

router.post("/login", validate(loginSchema), async (request, response) => {
  const user = await prisma.user.findUnique({
    where: { email: request.body.email }
  });

  if (!user) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  const isValid = await bcrypt.compare(request.body.password, user.password);
  if (!isValid) {
    return response.status(401).json({ message: "Invalid credentials" });
  }

  return response.json({
    token: signToken(user.id),
    user
  });
});

export default router;
