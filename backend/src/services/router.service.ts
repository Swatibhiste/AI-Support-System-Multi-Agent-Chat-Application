export function routeAgent(message: string): string {
  const text = message.toLowerCase();

  if (
    text.includes("order") ||
    text.includes("delivery") ||
    text.includes("status") ||
    text.includes("track")
  ) {
    return "order";
  }

  if (
    text.includes("payment") ||
    text.includes("refund") ||
    text.includes("bill") ||
    text.includes("invoice")
  ) {
    return "billing";
  }

  return "support";
}


