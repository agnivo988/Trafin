import { Router } from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth.js";
import { enforceTransactionLimit } from "../middleware/planGuard.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const transactionSchema = z.object({
  amount: z.number().positive(),
  category: z.string().min(2),
  type: z.enum(["debit", "credit"]),
  note: z.string().optional(),
  date: z.string().datetime(),
  merchant: z.string().optional(),
  channel: z.enum(["UPI", "BANK", "CARD", "WALLET", "CASH"]),
  source: z.enum(["manual", "sms"])
});

router.use(requireAuth);

router.get("/", async (request: AuthenticatedRequest, response) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: request.userId },
    orderBy: { date: "desc" }
  });

  return response.json(transactions);
});

router.post("/", validate(transactionSchema), enforceTransactionLimit, async (request: AuthenticatedRequest, response) => {
  const transaction = await prisma.transaction.create({
    data: {
      ...request.body,
      userId: request.userId!
    }
  });

  return response.status(201).json(transaction);
});

router.put("/:transactionId", validate(transactionSchema.partial()), async (request: AuthenticatedRequest, response) => {
  const existing = await prisma.transaction.findFirst({
    where: {
      id: request.params.transactionId,
      userId: request.userId
    }
  });

  if (!existing) {
    return response.status(404).json({ message: "Transaction not found" });
  }

  const transaction = await prisma.transaction.update({
    where: {
      id: request.params.transactionId
    },
    data: request.body
  });

  return response.json(transaction);
});

router.delete("/:transactionId", async (request: AuthenticatedRequest, response) => {
  const existing = await prisma.transaction.findFirst({
    where: {
      id: request.params.transactionId,
      userId: request.userId
    }
  });

  if (!existing) {
    return response.status(404).json({ message: "Transaction not found" });
  }

  await prisma.transaction.delete({
    where: {
      id: request.params.transactionId
    }
  });

  return response.status(204).send();
});

export default router;
