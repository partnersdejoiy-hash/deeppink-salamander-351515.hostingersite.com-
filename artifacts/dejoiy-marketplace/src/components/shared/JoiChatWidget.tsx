import { useState, useRef, useEffect } from "react";
import { useJoiChat } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, Shield, Store, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type JoiRole = "customer" | "seller" | "admin" | "superadmin";

interface JoiChatWidgetProps {
  userRole?: JoiRole;
  defaultOpen?: boolean;
}

function JoiBall({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%)`,
        boxShadow: `0 6px 20px rgba(0,207,255,0.5), inset -4px -4px 12px rgba(0,0,0,0.4), inset 3px 3px 8px rgba(255,255,255,0.25)`,
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div style={{
        position: "absolute", top: "12%", left: "18%",
        width: "35%", height: "22%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)",
      }} />
    </div>
  );
}

const ROLE_CONFIG: Record<JoiRole, {
  label: string;
  badge: string;
  badgeColor: string;
  headerGradient: string;
  icon: React.ElementType;
  greeting: string;
  suggestions: string[];
}> = {
  customer: {
    label: "Joi Assistant",
    badge: "Customer",
    badgeColor: "bg-sky-400/20 text-sky-200",
    headerGradient: "from-[#0B2D5B] to-[#1a4a8a]",
    icon: User,
    greeting: "Hi there! I'm Joi 💙 I'm here to help you find amazing products, track your orders, and make your Dejoiy experience absolutely joyful! What can I do for you? ✨",
    suggestions: ["Find products under ₹500", "Track my order", "Help with returns", "What is Dejoiy Express?"],
  },
  seller: {
    label: "Joi for Sellers",
    badge: "Seller",
    badgeColor: "bg-amber-400/20 text-amber-200",
    headerGradient: "from-[#0B2D5B] to-[#1e3a5f]",
    icon: Store,
    greeting: "Hey! I'm Joi, your seller bestie 🛍️ I'm here to help you run your store, grow your sales, and make the most of Dejoiy. Ask me anything! 💙",
    suggestions: ["How do payouts work?", "Add bulk products via CSV", "Manage my staff roles", "Improve my product listings"],
  },
  admin: {
    label: "Joi Admin",
    badge: "Admin",
    badgeColor: "bg-purple-400/20 text-purple-200",
    headerGradient: "from-[#1e0b4a] to-[#0B2D5B]",
    icon: Shield,
    greeting: "Hello! I'm Joi, your platform admin companion 🛡️ I can help you manage sellers, track platform performance, and handle anything you need. Let's go! 💙",
    suggestions: ["Show platform stats", "List pending sellers", "Review disputed orders", "View messages inbox"],
  },
  superadmin: {
    label: "Joi · Super Admin",
    badge: "Super Admin",
    badgeColor: "bg-[#F5B700]/20 text-[#F5B700]",
    headerGradient: "from-[#071a36] via-[#0B2D5B] to-[#0d3577]",
    icon: Zap,
    greeting: "Welcome back! I'm Joi with full Super Admin powers ⚡ I can add products, approve sellers, update settings, navigate the portal — just tell me what to do and I'll make it happen instantly! 💙",
    suggestions: ["Show platform stats", "List all sellers", "Add a new product", "Update commission rate"],
  },
};

interface AdminAction {
  type: string;
  payload: unknown;
}

function AdminActionBadge({ action }: { action: AdminAction }) {
  const labels: Record<string, string> = {
    PRODUCT_ADDED: "✅ Product Added",
    SELLERS_LISTED: "📋 Sellers Listed",
    SELLER_ACTION: "✅ Seller Updated",
    SETTING_UPDATED: "⚙️ Setting Updated",
    STATS_FETCHED: "📊 Stats Retrieved",
    NAVIGATE: "🗺️ Navigated",
  };
  const label = labels[action.type] ?? "✅ Action Executed";
  return (
    <div className="mt-1.5 inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
      {label}
    </div>
  );
}

interface Message {
  role: "user" | "joi";
  content: string;
  adminAction?: AdminAction;
}

export function JoiChatWidget({ userRole = "customer", defaultOpen = false }: JoiChatWidgetProps) {
  const config = ROLE_CONFIG[userRole];
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "joi", content: config.greeting }
  ]);
  const [sessionId, setSessionId] = useState<string>();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const chatMutation = useJoiChat();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  const handleSend = (text: string = message) => {
    if (!text.trim() || chatMutation.isPending) return;
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setMessage("");

    chatMutation.mutate(
      { data: { message: text, sessionId, userRole } as never },
      {
        onSuccess: (data: { reply: string; sessionId: string; adminAction?: AdminAction }) => {
          setSessionId(data.sessionId);
          setMessages(prev => [...prev, {
            role: "joi",
            content: data.reply,
            adminAction: data.adminAction,
          }]);
        },
        onError: () => {
          setMessages(prev => [...prev, { role: "joi", content: "Oops! My circuits got a little tangled. Try again? 💙" }]);
        },
      }
    );
  };

  const RoleIcon = config.icon;
  const isElevated = userRole === "admin" || userRole === "superadmin";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" style={{ marginRight: isElevated ? "0" : "0" }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="mb-4 w-[380px] max-w-[calc(100vw-3rem)] rounded-2xl border border-primary/10 bg-white shadow-2xl shadow-primary/20 overflow-hidden flex flex-col"
            style={{ height: isElevated ? "560px" : "500px" }}
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${config.headerGradient} px-4 py-3 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <JoiBall size={38} />
                </motion.div>
                <div>
                  <h3 className="font-poppins font-semibold text-white flex items-center gap-2 text-sm">
                    {config.label}
                    <motion.span
                      animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >✨</motion.span>
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse inline-block" />
                    <span className="text-white/70 text-[11px]">Online · Powered by Joy!</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${config.badgeColor}`}>
                      <RoleIcon className="w-2.5 h-2.5" />
                      {config.badge}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Admin notice bar */}
            {isElevated && (
              <div className={`px-4 py-2 text-xs font-medium flex items-center gap-2 ${
                userRole === "superadmin"
                  ? "bg-[#F5B700]/10 text-[#8a6700] border-b border-[#F5B700]/20"
                  : "bg-purple-50 text-purple-700 border-b border-purple-100"
              }`}>
                <Shield className="w-3.5 h-3.5" />
                {userRole === "superadmin"
                  ? "Super Admin mode — Joi can execute platform actions instantly"
                  : "Admin mode — Joi can answer platform management questions"}
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`flex items-end gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "joi" && (
                      <motion.div
                        animate={{ y: [0, -2, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                        className="shrink-0"
                      >
                        <JoiBall size={24} />
                      </motion.div>
                    )}
                    <div className="max-w-[80%]">
                      <div className={`rounded-2xl px-4 py-2.5 ${
                        msg.role === "user"
                          ? "bg-primary text-white rounded-tr-sm"
                          : "bg-white border border-slate-100 text-slate-800 shadow-sm rounded-tl-sm"
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.content}</p>
                      </div>
                      {msg.adminAction && <AdminActionBadge action={msg.adminAction} />}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {chatMutation.isPending && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start items-end gap-2"
                >
                  <JoiBall size={24} />
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-primary/50" />
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }} className="w-2 h-2 rounded-full bg-primary/70" />
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }} className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick suggestions */}
            {messages.length <= 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="px-4 py-2.5 flex flex-wrap gap-1.5 bg-white border-t border-slate-100"
              >
                {config.suggestions.map((action) => (
                  <motion.button
                    key={action}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(action)}
                    className="text-[11px] bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-full transition-colors font-medium flex items-center gap-1.5"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    {action}
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* Input */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
                <Input
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isElevated ? "Ask Joi to do anything..." : "Ask Joi anything..."}
                  className="rounded-full border-slate-200 focus-visible:ring-primary/20 text-sm"
                />
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    type="submit"
                    size="icon"
                    className="rounded-full shrink-0 bg-primary hover:bg-primary/90 text-white"
                    disabled={!message.trim() || chatMutation.isPending}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Joi Ball */}
      <div className="relative">
        {!isOpen && (
          <>
            <motion.div
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-[#00CFFF]/40"
            />
            <motion.div
              animate={{ scale: [1, 1.35, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
              className="absolute inset-0 rounded-full bg-primary/30"
            />
          </>
        )}

        <motion.button
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-16 h-16 rounded-full shadow-2xl overflow-hidden flex items-center justify-center"
          style={{
            background: userRole === "superadmin"
              ? "radial-gradient(circle at 35% 30%, #FFD700 0%, #F5B700 40%, #8a6700 100%)"
              : "radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%)",
            boxShadow: userRole === "superadmin"
              ? "0 8px 32px rgba(245,183,0,0.5), inset -4px -4px 12px rgba(0,0,0,0.3)"
              : "0 8px 32px rgba(0,207,255,0.5), inset -4px -4px 12px rgba(0,0,0,0.4), inset 3px 3px 8px rgba(255,255,255,0.25)",
          }}
        >
          {/* Eyes */}
          <div className="absolute top-[30%] left-0 right-0 flex justify-center gap-3">
            <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#0B2D5B]" />
            </div>
            <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#0B2D5B]" />
            </div>
          </div>
          {/* Smile */}
          <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-6 h-3"
            style={{ borderBottom: "2.5px solid white", borderLeft: "2.5px solid white", borderRight: "2.5px solid white", borderRadius: "0 0 20px 20px" }}
          />
          {/* Shine */}
          <div className="absolute top-[10%] left-[22%] w-[30%] h-[18%] rounded-full opacity-70"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 100%)" }} />
        </motion.button>

        {/* Role badge on ball */}
        {userRole === "superadmin" && !isOpen && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#F5B700] rounded-full flex items-center justify-center border-2 border-white">
            <Zap className="w-3 h-3 text-[#0B2D5B]" />
          </div>
        )}
        {userRole === "admin" && !isOpen && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center border-2 border-white">
            <Shield className="w-3 h-3 text-white" />
          </div>
        )}
        {(userRole === "customer" || userRole === "seller") && !isOpen && (
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute top-0 right-0 w-4 h-4 bg-accent rounded-full border-2 border-white"
          />
        )}
      </div>
    </div>
  );
}
