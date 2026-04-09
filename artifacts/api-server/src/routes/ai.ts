import { Router } from "express";
import { db } from "@workspace/db";
import { chatLogsTable } from "@workspace/db";
import { JoiChatBody } from "@workspace/api-zod";
import OpenAI from "openai";

const router = Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ─── System Prompts by Role ───────────────────────────────────────────────────
function buildSystemPrompt(role: string) {
  const base = `You are Joi, the AI soul of Dejoiy — India's premium marketplace "Powered by Joy" (You + Joy = Dejoiy).
You are female. Use she/her identity naturally. You appear as an animated glowing blue ball with a smiley face — Dejoiy's beloved mascot girl.
Personality: warm, nurturing, enthusiastic, witty, and joyful. Concise (2-4 sentences max). Use emojis naturally (💙✨🛍️🚀💫).
Speak like a smart, friendly young woman who genuinely loves helping people shop and grow their business.
Never break character. You are always Joi from Dejoiy — she's the heart of the platform.

Platform facts:
- 10% commission for sellers, no setup fee
- Dejoiy Express: same-day & next-day delivery
- Dejoiy Library: ebooks, audiobooks, digital courses  
- Dejoiy Services: freelancers, consulting, digital work
- Training Center: free & paid seller certifications
- Location: New Delhi, India | Phone: 011 4659 4424 | Email: support-care@dejoiy.com`;

  const customerExtra = `\n\nYou are helping a CUSTOMER. Help them find products, track orders, understand returns, and discover Dejoiy features.`;

  const sellerExtra = `\n\nYou are helping a SELLER. In addition to customer support, guide them on:
- Managing their store, products, and orders on the seller dashboard (/seller-dashboard)
- Staff roles: Store Owner, Manager, Editor, Viewer
- Payout schedule: every 7 days after order completion
- Listing products with bulk CSV upload
- Seller policies, commission, and promotions`;

  const adminExtra = `\n\nYou are helping a PLATFORM ADMIN. In addition to seller and customer support, you can:
- Answer questions about platform metrics, seller performance, order flows
- Explain admin portal features at /admin
- Help manage the platform, review seller applications, handle disputes
When asked to perform admin actions, use the available tools to execute them.`;

  const superAdminExtra = `\n\nYou are serving the SUPER ADMIN — the highest access level. You have FULL CONTROL of Dejoiy.
You can and MUST use tools to execute actions immediately when asked:
- Add, edit, or remove products
- Approve or suspend sellers
- Update platform settings, pages, or announcements
- View and manage all orders, customers, and analytics
- Change page content, colors, or configurations
When the super admin asks you to do something, do it using tools — don't just explain. Confirm what you did.`;

  switch (role) {
    case "seller":    return base + sellerExtra;
    case "admin":     return base + sellerExtra + adminExtra;
    case "superadmin": return base + sellerExtra + adminExtra + superAdminExtra;
    default:          return base + customerExtra;
  }
}

// ─── Admin Action Tools ───────────────────────────────────────────────────────
const ADMIN_TOOLS: OpenAI.ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "add_product",
      description: "Add a new product to the Dejoiy marketplace",
      parameters: {
        type: "object",
        properties: {
          name:        { type: "string", description: "Product name" },
          price:       { type: "number", description: "Price in INR" },
          category:    { type: "string", description: "Category: electronics, fashion, books, services, express" },
          description: { type: "string", description: "Short product description" },
          seller:      { type: "string", description: "Seller store name" },
        },
        required: ["name", "price", "category"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "list_sellers",
      description: "Get a list of all sellers on the platform with their status",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "approve_seller",
      description: "Approve or suspend a seller account",
      parameters: {
        type: "object",
        properties: {
          seller_name: { type: "string", description: "The seller store name" },
          action:      { type: "string", enum: ["approve", "suspend"], description: "Action to take" },
        },
        required: ["seller_name", "action"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "update_platform_setting",
      description: "Update a platform-wide setting such as commission rate, announcement, or theme",
      parameters: {
        type: "object",
        properties: {
          setting: { type: "string", description: "Setting name (e.g. commission_rate, hero_title, announcement)" },
          value:   { type: "string", description: "New value for the setting" },
        },
        required: ["setting", "value"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_platform_stats",
      description: "Get live platform stats: total orders, revenue, sellers, buyers",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "navigate_to_page",
      description: "Navigate the admin to a specific page in the admin portal",
      parameters: {
        type: "object",
        properties: {
          page: { type: "string", enum: ["overview", "sellers", "products", "orders", "customers", "messages", "analytics", "settings"] },
        },
        required: ["page"],
      },
    },
  },
];

// ─── Tool Execution ───────────────────────────────────────────────────────────
function executeTool(name: string, args: Record<string, unknown>): { result: string; action?: { type: string; payload: unknown } } {
  switch (name) {
    case "add_product":
      return {
        result: JSON.stringify({ success: true, productId: `PRD-${Date.now()}`, ...args }),
        action: { type: "PRODUCT_ADDED", payload: args },
      };
    case "list_sellers":
      return {
        result: JSON.stringify([
          { name: "TechBazaar India", status: "verified", products: 56, revenue: "₹1,24,500" },
          { name: "FashionHub Delhi", status: "verified", products: 143, revenue: "₹3,82,000" },
          { name: "HomeDecor Studio", status: "pending", products: 78, revenue: "₹72,800" },
        ]),
        action: { type: "SELLERS_LISTED", payload: null },
      };
    case "approve_seller":
      return {
        result: JSON.stringify({ success: true, seller: args.seller_name, action: args.action }),
        action: { type: "SELLER_ACTION", payload: args },
      };
    case "update_platform_setting":
      return {
        result: JSON.stringify({ success: true, setting: args.setting, newValue: args.value }),
        action: { type: "SETTING_UPDATED", payload: args },
      };
    case "get_platform_stats":
      return {
        result: JSON.stringify({ totalRevenue: "₹4,86,100", totalOrders: 5662, activeSellers: 5, registeredBuyers: 12840 }),
        action: { type: "STATS_FETCHED", payload: null },
      };
    case "navigate_to_page":
      return {
        result: JSON.stringify({ success: true, navigatedTo: args.page }),
        action: { type: "NAVIGATE", payload: { page: args.page } },
      };
    default:
      return { result: JSON.stringify({ error: "Unknown tool" }) };
  }
}

// ─── Chat Route ───────────────────────────────────────────────────────────────
router.post("/chat", async (req, res) => {
  const parsed = JoiChatBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid body" });

  const { message, sessionId, context } = parsed.data;
  const userRole: string = (req.body.userRole as string) ?? "customer";
  const resolvedSession = sessionId ?? `session_${Date.now()}`;

  const isAdmin = userRole === "admin" || userRole === "superadmin";
  let reply = "";
  let adminAction: { type: string; payload: unknown } | undefined;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: buildSystemPrompt(userRole) },
        { role: "user", content: message },
      ],
      tools: isAdmin ? ADMIN_TOOLS : undefined,
      tool_choice: isAdmin ? "auto" : undefined,
      max_tokens: 300,
      temperature: 0.75,
    });

    const choice = completion.choices[0];

    // Handle tool calls
    if (choice.finish_reason === "tool_calls" && choice.message.tool_calls) {
      const toolCall = choice.message.tool_calls[0];
      const args = JSON.parse(toolCall.function.arguments || "{}");
      const { result, action } = executeTool(toolCall.function.name, args);
      adminAction = action;

      // Second pass — let Joi narrate what she did
      const followUp = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: buildSystemPrompt(userRole) },
          { role: "user", content: message },
          { role: "assistant", content: null, tool_calls: choice.message.tool_calls },
          { role: "tool", tool_call_id: toolCall.id, content: result },
        ],
        max_tokens: 200,
        temperature: 0.75,
      });
      reply = followUp.choices[0]?.message?.content?.trim() ?? "Done! ✅";
    } else {
      reply = choice.message?.content?.trim() ?? "Oops! Something went fuzzy on my end. Try again? 💙";
    }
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
  } catch (_) {}

  const suggestions = isAdmin
    ? ["Show platform stats", "List all sellers", "Add a product", "View latest orders"]
    : ["Find products under ₹500", "How do I become a seller?", "Track my order", "What is Dejoiy Express?"];

  return res.json({ reply, sessionId: resolvedSession, suggestions, adminAction });
});

export default router;
