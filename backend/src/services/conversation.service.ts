import { prisma } from "../db/prisma";
import { routeAgent } from "./router.service";
import { supportAgent } from "../agents/support.agent";
import { orderAgent } from "../agents/order.agent";
import { billingAgent } from "../agents/billing.agent";

export async function handleChat(message: string, conversationId?: string) {
  const conversation =
    conversationId
      ? await prisma.conversation.findUnique({ where: { id: conversationId } })
      : await prisma.conversation.create({ data: {} });

  await prisma.message.create({
    data: {
      role: "user",
      content: message,
      conversationId: conversation!.id,
    },
  });

  const agent = routeAgent(message);
  let response = "";

  if (agent === "order") response = await orderAgent(message);
  else if (agent === "billing") response = await billingAgent(message);
  else response = await supportAgent(message);

  await prisma.message.create({
    data: {
      role: agent,
      content: response,
      conversationId: conversation!.id,
    },
  });

  return {
    conversationId: conversation!.id,
    agent,
    response,
  };
}

export async function getConversation(conversationId: string) {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  return conversation;
}


