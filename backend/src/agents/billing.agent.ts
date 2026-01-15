export async function billingAgent(message: string) {
  const text = message.toLowerCase();

  if (text.includes("refund")) {
    return "Refunds are processed within 5–7 business days after approval.";
  }

  if (text.includes("payment")) {
    return "Your payment was received successfully. Thank you!";
  }

  if (text.includes("invoice")) {
    return "Your invoice will be sent to your registered email address.";
  }

  return "I can help with payments, refunds, and invoices.";
}



