import { Router } from "express";

import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", async (request: AuthenticatedRequest, response) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: request.userId }
  });

  const monthlySpend = transactions
    .filter((transaction) => transaction.type === "debit")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const byCategory = transactions.reduce<Record<string, number>>((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] ?? 0) + Number(transaction.amount);
    return acc;
  }, {});

  return response.json({
    monthlySpend,
    byCategory,
    nudges: [
      "UPI spends are trending higher on weekends.",
      "Bills remain stable and predictable.",
      "Your largest category this month is ideal for a spending cap alert."
    ]
  });
});

export default router;
