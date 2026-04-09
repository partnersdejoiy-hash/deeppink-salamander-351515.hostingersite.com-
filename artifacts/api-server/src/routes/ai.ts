import { Router } from "express";
import { db } from "@workspace/db";
import { chatLogsTable } from "@workspace/db";
import { JoiChatBody } from "@workspace/api-zod";

const router = Router();

const joiResponses: Record<string, string> = {
  default: "Hi! I'm Joi! Your Dejoiy assistant. I'm here to help you shop, sell, and explore! What can I help you with today?",
  help: "I'd love to help! You can ask me about finding products, tracking orders, becoming a seller, or exploring different categories on Dejoiy. What do you need?",
  product: "Great choice! Dejoiy has millions of products from verified sellers. Would you like me to help you find something specific? Just tell me what you're looking for!",
  seller: "Want to start selling on Dejoiy? It's super easy! Low commission (only 5%), access to 2M+ buyers, and our Seller Center guides you every step. Want to know more?",
  order: "I can help with your order! You can track it in your account dashboard, or share your order ID and I'll look into it for you. Dejoiy Express ensures super fast delivery!",
  delivery: "Dejoiy Express offers same-day and next-day delivery for eligible products. Your happiness is our priority — Powered by Joy!",
};

function generateJoiReply(message: string): string {
  const lower = message.toLowerCase();
  
  if (lower.includes("product") || lower.includes("find") || lower.includes("search") || lower.includes("buy")) {
    return `Joi found something amazing! ${joiResponses.product}`;
  }
  if (lower.includes("sell") || lower.includes("seller") || lower.includes("store") || lower.includes("shop")) {
    return joiResponses.seller;
  }
  if (lower.includes("order") || lower.includes("track") || lower.includes("return")) {
    return joiResponses.order;
  }
  if (lower.includes("delivery") || lower.includes("shipping") || lower.includes("express") || lower.includes("fast")) {
    return joiResponses.delivery;
  }
  if (lower.includes("help") || lower.includes("support")) {
    return joiResponses.help;
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hi there! I'm Joi — your Dejoiy assistant! You + Joy = Dejoiy! I'm here to make your marketplace experience amazing. How can I help?";
  }
  
  return `${joiResponses.default} Remember: You + Joy = Dejoiy!`;
}

router.post("/chat", async (req, res) => {
  const parsed = JoiChatBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { message, sessionId, context } = parsed.data;
  const resolvedSession = sessionId ?? `session_${Date.now()}`;

  const reply = generateJoiReply(message);

  await db.insert(chatLogsTable).values({
    sessionId: resolvedSession,
    userMessage: message,
    joiReply: reply,
    context: context ?? null,
  });

  const suggestions = [
    "Find products under ₹500",
    "How do I sell on Dejoiy?",
    "Track my order",
    "Browse categories",
  ];

  return res.json({
    reply,
    sessionId: resolvedSession,
    suggestions,
  });
});

export default router;
