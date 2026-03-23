import { NextFunction, Response } from "express";

import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest } from "./auth.js";

const planCaps = {
  free: { transactions: 50, groups: 2 },
  premium: { transactions: null, groups: null },
  business: { transactions: null, groups: null }
} as const;

export const enforceTransactionLimit = async (
  request: AuthenticatedRequest,
  response: Response,
  next: NextFunction
) => {
  const user = await prisma.user.findUnique({
    where: { id: request.userId }
  });

  if (!user) {
    return response.status(404).json({ message: "User not found" });
  }

  const limit = planCaps[user.planType].transactions;
  if (limit === null) {
    return next();
  }

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const count = await prisma.transaction.count({
    where: {
      userId: user.id,
      createdAt: {
        gte: monthStart
      }
    }
  });

  if (count >= limit) {
    return response.status(403).json({
      message: "Monthly transaction limit reached for current plan."
    });
  }

  return next();
};
