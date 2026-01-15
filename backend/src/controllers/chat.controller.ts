import { handleChat } from "../services/conversation.service";

export async function chatController(c: any) {
  const { message, conversationId } = await c.req.json();

  const result = await handleChat(message, conversationId);

  return c.json(result);
}

import { getConversation } from "../services/conversation.service";

export async function getConversationController(c: any) {
  const id = c.req.param("id");
  const conversation = await getConversation(id);
  return c.json(conversation);
}


