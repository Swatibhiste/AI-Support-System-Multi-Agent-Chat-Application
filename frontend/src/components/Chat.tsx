import { useState } from "react";
import { sendMessage } from "../services/api";

type Message = {
  role: string;
  content: string;
};

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | undefined>();

  async function handleSend() {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);

    const res = await sendMessage(input, conversationId);

    setConversationId(res.conversationId);
    setMessages((prev) => [
      ...prev,
      { role: res.agent, content: res.response },
    ]);

    setInput("");
  }

  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h2>AI Support Chat</h2>

      <div
        style={{
          border: "1px solid #ccc",
          padding: 10,
          height: 300,
          overflowY: "auto",
          marginBottom: 10,
        }}
      >
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.role}:</strong> {m.content}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type a message..."
        style={{ width: "80%", padding: 8 }}
      />

      <button onClick={handleSend} style={{ padding: 8, marginLeft: 5 }}>
        Send
      </button>
    </div>
  );
}

