import { SMSParseResult, TransactionCategory } from "@/utils/types";

const CATEGORY_RULES: Record<TransactionCategory, RegExp[]> = {
  Food: [/swiggy|zomato|restaurant|cafe|pizza|food/i],
  Bills: [/bill|electricity|water|recharge|broadband|utility/i],
  Travel: [/uber|ola|irctc|flight|metro|fuel|petrol/i],
  Shopping: [/amazon|flipkart|myntra|shop|store/i],
  Transfer: [/upi|sent to|debited|transferred|imps|neft/i],
  Entertainment: [/netflix|spotify|movie|bookmyshow|prime/i],
  Health: [/pharmacy|hospital|medic|apollo|health/i],
  Others: []
};

export const detectCategory = (text: string): TransactionCategory => {
  const matched = Object.entries(CATEGORY_RULES).find(([, rules]) =>
    rules.some((rule) => rule.test(text))
  );

  return (matched?.[0] as TransactionCategory | undefined) ?? "Others";
};

export const parseIndianExpenseSMS = (message: string): SMSParseResult | null => {
  const amountMatch = message.match(/(?:rs\.?|inr|₹)\s?([\d,]+(?:\.\d{1,2})?)/i);
  const merchantMatch =
    message.match(/(?:to|at|towards|from)\s([a-z0-9 .&-]{2,40})/i) ||
    message.match(/(?:merchant|upi)\s([a-z0-9 .&-]{2,40})/i);
  const upiDetected = /upi|gpay|google pay|phonepe|paytm|bhim/i.test(message);
  const walletDetected = /wallet|mobikwik|amazon pay/i.test(message);
  const bankDetected = /a\/c|account|debited|credited|bank/i.test(message);

  if (!amountMatch) {
    return null;
  }

  const amount = Number(amountMatch[1].replace(/,/g, ""));
  const merchant = merchantMatch?.[1]?.trim() ?? "Unknown merchant";
  const date = new Date().toISOString();
  const channel = upiDetected ? "UPI" : walletDetected ? "WALLET" : bankDetected ? "BANK" : "CARD";

  return {
    amount,
    merchant,
    date,
    category: detectCategory(message),
    channel,
    confidence: merchantMatch ? 0.89 : 0.66
  };
};
