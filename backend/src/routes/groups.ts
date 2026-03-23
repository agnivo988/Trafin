import { Router } from "express";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const groupSchema = z.object({
  name: z.string().min(2),
  memberIds: z.array(z.string()).min(1)
});

router.use(requireAuth);

router.get("/", async (request: AuthenticatedRequest, response) => {
  const groups = await prisma.group.findMany({
    where: {
      members: {
        some: {
          userId: request.userId
        }
      }
    },
    include: {
      members: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          }
        }
      },
      splits: true
    }
  });

  return response.json(groups);
});

router.post("/", validate(groupSchema), async (request: AuthenticatedRequest, response) => {
  const group = await prisma.group.create({
    data: {
      name: request.body.name,
      createdBy: request.userId!,
      members: {
        create: [
          { userId: request.userId! },
          ...request.body.memberIds
            .filter((memberId) => memberId !== request.userId)
            .map((memberId) => ({ userId: memberId }))
        ]
      }
    },
    include: {
      members: true
    }
  });

  return response.status(201).json(group);
});

export default router;
