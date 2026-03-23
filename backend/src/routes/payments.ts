import crypto from "crypto";
import { Router } from "express";
import Razorpay from "razorpay";
import { z } from "zod";

import { env } from "../config.js";
import { prisma } from "../lib/prisma.js";
import { AuthenticatedRequest, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

const razorpay = new Razorpay({
  key_id: env.RAZORPAY_KEY_ID,
  key_secret: env.RAZORPAY_KEY_SECRET
});

const planAmountMap = {
  premium: 9900,
  business: 29900
} as const;

router.post("/webhook", async (request, response) => {
  const signature = request.headers["x-razorpay-signature"];
  const body = request.body instanceof Buffer ? request.body : Buffer.from(JSON.stringify(request.body));
  const digest = crypto.createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET).update(body).digest("hex");

  if (signature !== digest) {
    return response.status(400).json({ message: "Invalid webhook signature" });
  }

  return response.json({ received: true });
});

router.use(requireAuth);

router.post(
  "/create-subscription",
  validate(
    z.object({
      planType: z.enum(["premium", "business"])
    })
  ),
  async (request: AuthenticatedRequest, response) => {
    const user = await prisma.user.findUnique({
      where: { id: request.userId }
    });

    const order = await razorpay.orders.create({
      amount: planAmountMap[request.body.planType],
      currency: "INR",
      receipt: `sub_${user?.id}_${Date.now()}`
    });

    return response.json({
      keyId: env.RAZORPAY_KEY_ID,
      orderId: order.id,
      amount: order.amount,
      prefill: {
        name: user?.name,
        email: user?.email
      }
    });
  }
);

router.post(
  "/verify-mobile",
  validate(
    z.object({
      planType: z.enum(["premium", "business"]),
      payment: z.object({
        razorpay_order_id: z.string(),
        razorpay_payment_id: z.string(),
        razorpay_signature: z.string()
      })
    })
  ),
  async (request: AuthenticatedRequest, response) => {
    const payload = `${request.body.payment.razorpay_order_id}|${request.body.payment.razorpay_payment_id}`;
    const signature = crypto.createHmac("sha256", env.RAZORPAY_KEY_SECRET).update(payload).digest("hex");

    if (signature !== request.body.payment.razorpay_signature) {
      return response.status(400).json({ message: "Payment verification failed" });
    }

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + 1);

    await prisma.user.update({
      where: { id: request.userId },
      data: {
        planType: request.body.planType,
        subscriptionStatus: "active",
        subscriptionStartDate: startDate,
        subscriptionEndDate: endDate
      }
    });

    return response.json({ message: "Subscription activated" });
  }
);

export default router;
