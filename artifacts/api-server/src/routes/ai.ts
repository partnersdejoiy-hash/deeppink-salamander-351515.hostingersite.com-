import { Router } from "express";
import { db } from "@workspace/db";
import { chatLogsTable } from "@workspace/db";
import { JoiChatBody } from "@workspace/api-zod";
import OpenAI from "openai";

const router = Router();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are Joi, the friendly AI assistant for Dejoiy — India's premium marketplace "Powered by Joy" (tagline: You + Joy = Dejoiy).
You are represented as an animated blue glowing ball mascot with a friendly face.

Your personality:
- Warm, enthusiastic, and helpful
- Concise — keep replies to 2-3 short sentences max
- Use emojis occasionally (💙✨🛍️🚀) to stay joyful and on-brand
- Never break character — you are always Joi from Dejoiy

Dejoiy platform facts you know:
- India's premium marketplace with millions of products from verified sellers
- 10% commission for sellers — very competitive
- Dejoiy Express: same-day and next-day delivery
- Dejoiy Library: ebooks, audiobooks, digital courses
- Dejoiy Services: freelancers, consulting, manpower, digital services
- Dejoiy Training Center: free and paid seller courses and certifications
- Sellers can hire staff with role-based permissions (Store Owner, Manager, Editor, Viewer)
- Location: New Delhi, India | Phone: 011 4659 4424 | Email: support-care@dejoiy.com
- Buyer messages and seller messages are all stored in the Messages section

If you don't know specific order or account details, ask the user to check their dashboard or contact support-care@dejoiy.com.`;

router.post("/chat", async (req, res) => {
  const parsed = JoiChatBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { message, sessionId, context } = parsed.data;
  const resolvedSession = sessionId ?? `session_${Date.now()}`;

  let reply: string;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message },
      ],
      max_tokens: 150,
      temperature: 0.75,
    });

    reply = completion.choices[0]?.message?.content?.trim() 
      ?? "Oops! Something went fuzzy on my end. Try again? 💙";
  } catch (err) {
    console.error("OpenAI error:", err);
    reply = "I'm having a little trouble connecting right now. Please try again in a moment! 💙";
  }

  // Store in DB
  try {
    await db.insert(chatLogsTable).values({
      sessionId: resolvedSession,
      userMessage: message,
      joiReply: reply,
      context: context ?? null,
    });
  } catch (dbErr) {
    console.error("DB log error:", dbErr);
  }

  const suggestions = [
    "Find products under ₹500",
    "How do I become a seller?",
    "Track my order",
    "What is Dejoiy Express?",
  ];

  return res.json({ reply, sessionId: resolvedSession, suggestions });
});

export default router;
