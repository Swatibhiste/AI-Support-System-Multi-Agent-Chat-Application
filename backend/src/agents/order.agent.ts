export async function orderAgent(message: string) {
  const text = message.toLowerCase();

  if (text.includes("status")) {
    return "Your order is currently being processed and will be shipped soon.";
  }

  if (text.includes("delivery")) {
    return "Orders are usually delivered within 3–5 business days.";
  }

  if (text.includes("cancel")) {
    return "You can cancel your order before it is shipped. Would you like me to help with that?";
  }

  return "I can help with order status, delivery updates, or cancellations.";
}
