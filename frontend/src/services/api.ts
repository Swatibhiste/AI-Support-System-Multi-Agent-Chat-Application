const API_BASE = "http://localhost:3000/api/chat";

export async function sendMessage(
  message: string,
  conversationId?: string
) {
  const res = await fetch(`${API_BASE}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message, conversationId }),
  });

  return res.json();
}

export async function getConversation(conversationId: string) {
  const res = await fetch(`${API_BASE}/conversations/${conversationId}`);
  return res.json();
}

