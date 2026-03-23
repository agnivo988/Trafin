import RazorpayCheckout from "react-native-razorpay";

import { api } from "@/services/api";
import { PLAN_PRICING } from "@/utils/constants";
import { PlanType } from "@/utils/types";

export const startSubscriptionCheckout = async (planType: Exclude<PlanType, "free">) => {
  const response = await api.post("/payments/create-subscription", { planType });
  const subscriptionOrder = response.data;

  const payment = await RazorpayCheckout.open({
    description: `Smart Expense ${PLAN_PRICING[planType].label} Plan`,
    currency: "INR",
    key: subscriptionOrder.keyId,
    amount: subscriptionOrder.amount,
    order_id: subscriptionOrder.orderId,
    name: "Smart Expense Tracker",
    prefill: subscriptionOrder.prefill,
    theme: {
      color: "#4F46E5"
    }
  });

  await api.post("/payments/verify-mobile", {
    planType,
    payment
  });

  return payment;
};
