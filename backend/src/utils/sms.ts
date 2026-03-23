export const detectCategory = (message: string) => {
  const patterns: Record<string, RegExp> = {
    Food: /swiggy|zomato|restaurant|food/i,
    Bills: /bill|recharge|utility|electricity/i,
    Travel: /uber|ola|metro|petrol|irctc/i,
    Shopping: /amazon|flipkart|myntra|shopping/i,
    Transfer: /upi|debited|transfer|imps|neft/i,
    Entertainment: /spotify|netflix|movie|bookmyshow/i,
    Health: /pharmacy|hospital|apollo|medic/i
  };

  for (const [category, pattern] of Object.entries(patterns)) {
    if (pattern.test(message)) {
      return category;
    }
  }

  return "Others";
};

export const parseSMSMessage = (message: string) => {
  const amountMatch = message.match(/(?:rs\.?|inr|₹)\s?([\d,]+(?:\.\d{1,2})?)/i);
  const merchantMatch =
    message.match(/(?:to|at|towards|from)\s([a-z0-9 .&-]{2,40})/i) ||
    message.match(/(?:merchant|upi)\s([a-z0-9 .&-]{2,40})/i);

  if (!amountMatch) {
    return null;
  }

  const amount = Number(amountMatch[1].replace(/,/g, ""));
  const lower = message.toLowerCase();

  return {
    amount,
    merchant: merchantMatch?.[1]?.trim() ?? "Unknown merchant",
    date: new Date().toISOString(),
    category: detectCategory(message),
    channel: /gpay|phonepe|paytm|upi|bhim/i.test(lower)
      ? "UPI"
      : /wallet/i.test(lower)
        ? "WALLET"
        : /bank|debited|credited|account/i.test(lower)
          ? "BANK"
          : "CARD",
    confidence: merchantMatch ? 0.89 : 0.68
  };
};
