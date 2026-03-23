import { Router } from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const splitSchema = z.object({
  groupId: z.string().min(1),
  amount: z.number().positive(),
  title: z.string().min(2),
  splitBetween: z.array(
    z.object({
      memberId: z.string().min(1),
      amount: z.number().positive(),
      settled: z.boolean().default(false)
    })
  )
});

router.use(requireAuth);

router.post("/", validate(splitSchema), async (request: AuthenticatedRequest, response) => {
  const split = await prisma.split.create({
    data: {
      groupId: request.body.groupId,
      payerId: request.userId!,
      amount: request.body.amount,
      title: request.body.title,
      splitBetween: request.body.splitBetween
    }
  });

  return response.status(201).json(split);
});

router.get("/balances/:groupId", async (request: AuthenticatedRequest, response) => {
  const splits = await prisma.split.findMany({
    where: { groupId: request.params.groupId }
  });

  const balances = splits.reduce<Record<string, number>>((acc, split) => {
    const entries = split.splitBetween as { memberId: string; amount: number; settled: boolean }[];
    acc[split.payerId] = (acc[split.payerId] ?? 0) + Number(split.amount);

    entries.forEach((entry) => {
      acc[entry.memberId] = (acc[entry.memberId] ?? 0) - entry.amount;
    });

    return acc;
  }, {});

  return response.json({ balances });
});

export default router;
