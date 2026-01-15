export async function supportAgent(message: string) {
  const text = message.toLowerCase();

  if (["hi", "hii", "hello", "hey"].includes(text)) {
    return "Hello! 👋 How can I help you today?";
  }

  if (text.includes("help")) {
    return (
      "I can help you with:\n" +
      "• Order status & delivery\n" +
      "• Payments & refunds\n" +
      "• General support questions"
    );
  }

  return "Our support team is here to help. Please tell me more about your issue.";
}

