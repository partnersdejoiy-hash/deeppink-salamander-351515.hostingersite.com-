import { useState, useRef, useEffect, useCallback } from "react";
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

/* ─── Joi SVG Character ───────────────────────────────────────────────────────
   Full mascot: glossy orb body, eyelashes, pink cheeks, arms, shopping bag.
   role="superadmin" → gold variant.
──────────────────────────────────────────────────────────────────────────── */
function JoiCharacter({
  width = 80,
  role = "customer",
  tiltX = 0,
  tiltY = 0,
}: {
  width?: number;
  role?: JoiRole;
  tiltX?: number;
  tiltY?: number;
}) {
  const gold = role === "superadmin";
  const c1 = gold ? "#FFE066" : "#7DF0FF";
  const c2 = gold ? "#F5B700" : "#00CFFF";
  const c3 = gold ? "#9a6c00" : "#0B2D5B";
  const c4 = gold ? "#4a3000" : "#071a36";
  const glow = gold ? "rgba(245,183,0,0.55)" : "rgba(0,207,255,0.55)";
  const id = `joi-${role}`;
  const height = Math.round(width * 1.35);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 135"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotateX(${tiltY}deg) rotateY(${tiltX}deg)`, transition: "transform 0.25s ease", display: "block" }}
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="34%" cy="28%" r="68%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="38%" stopColor={c2} />
          <stop offset="72%" stopColor={c3} />
          <stop offset="100%" stopColor={c4} />
        </radialGradient>
        <radialGradient id={`shine-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <radialGradient id={`cheek-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9EB5" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FF9EB5" stopOpacity="0" />
        </radialGradient>
        <filter id={`glow-${id}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feFlood floodColor={glow} floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`innerShadow-${id}`}>
          <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
          <feOffset dx="-3" dy="-3" result="offset" />
          <feComposite in="offset" in2="SourceAlpha" operator="out" result="inner" />
          <feFlood floodColor="rgba(0,0,0,0.35)" result="color" />
          <feComposite in="color" in2="inner" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Shadow under character ─────────────────────── */}
      <ellipse cx="50" cy="130" rx="32" ry="5" fill={c3} opacity="0.18" />

      {/* ── Feet ─────────────────────────────────────── */}
      <ellipse cx="37" cy="123" rx="8.5" ry="5" fill={c2} opacity="0.85" />
      <ellipse cx="63" cy="123" rx="8.5" ry="5" fill={c2} opacity="0.85" />

      {/* ── Left arm (waving up) ─────────────────────── */}
      <path d="M23 63 Q9 55 7 42" stroke={c2} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      {/* Left hand fingers */}
      <circle cx="7" cy="38" r="6.5" fill={c2} />
      <circle cx="2"  cy="33" r="3.5" fill={c1} opacity="0.9" />
      <circle cx="8"  cy="31" r="3.5" fill={c1} opacity="0.9" />
      <circle cx="14" cy="32" r="3.5" fill={c1} opacity="0.9" />

      {/* ── Right arm (holding bag) ─────────────────── */}
      <path d="M77 63 Q91 58 96 70" stroke={c2} strokeWidth="7.5" strokeLinecap="round" fill="none" />
      <circle cx="97" cy="74" r="5.5" fill={c2} />

      {/* ── Shopping bag ─────────────────────────────── */}
      <rect x="90" y="75" width="20" height="17" rx="3.5" fill="#F5B700" />
      <rect x="90" y="75" width="20" height="5" rx="2" fill="#e6a800" opacity="0.7" />
      {/* bag handle */}
      <path d="M93 75 Q93 69 100 69 Q107 69 107 75" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* D on bag */}
      <text x="100" y="87" fontFamily="Poppins,Arial,sans-serif" fontSize="8" fontWeight="800" fill="#0B2D5B" textAnchor="middle">D</text>
      {/* bag shine */}
      <rect x="91" y="76" width="7" height="3" rx="1.5" fill="rgba(255,255,255,0.35)" />

      {/* ── Body (main orb) ─────────────────────────── */}
      <circle cx="50" cy="70" r="48" fill={`url(#bg-${id})`} filter={`url(#glow-${id})`} />

      {/* ── Inner depth shadow ───────────────────────── */}
      <circle cx="50" cy="70" r="48" fill="none" stroke={c4} strokeWidth="4" strokeOpacity="0.3" />

      {/* ── "D" watermark inside body ────────────────── */}
      <text x="50" y="84" fontFamily="Poppins,Arial,sans-serif" fontSize="42" fontWeight="800"
        fill="rgba(255,255,255,0.10)" textAnchor="middle" letterSpacing="-2">D</text>

      {/* ── Gloss shine (top-left) ───────────────────── */}
      <ellipse cx="34" cy="46" rx="15" ry="10" fill={`url(#shine-${id})`} opacity="0.8" />
      {/* smaller secondary shine */}
      <ellipse cx="26" cy="55" rx="5" ry="3" fill="white" opacity="0.22" />

      {/* ── Pink blush cheeks ─────────────────────────── */}
      <ellipse cx="27" cy="76" rx="10" ry="7" fill={`url(#cheek-${id})`} />
      <ellipse cx="73" cy="76" rx="10" ry="7" fill={`url(#cheek-${id})`} />

      {/* ─── LEFT EYE ─────────────────────────────────── */}
      {/* white */}
      <ellipse cx="38" cy="63" rx="10" ry="11" fill="white" />
      {/* iris */}
      <ellipse cx="39" cy="64.5" rx="6" ry="7" fill={c3} />
      {/* pupil */}
      <ellipse cx="39.5" cy="65.5" rx="3.5" ry="4" fill={c4} />
      {/* catch light */}
      <ellipse cx="43" cy="61" rx="2.8" ry="2.2" fill="white" opacity="0.92" />
      <ellipse cx="37" cy="68" rx="1.2" ry="1" fill="white" opacity="0.5" />
      {/* upper lid */}
      <path d="M28 58 Q38 54 48 58" stroke={c3} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* eyelashes */}
      <line x1="30" y1="57" x2="27" y2="53" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="37" y1="53" x2="37" y2="49" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="45" y1="55" x2="48" y2="52" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />

      {/* ─── RIGHT EYE ────────────────────────────────── */}
      {/* white */}
      <ellipse cx="62" cy="63" rx="10" ry="11" fill="white" />
      {/* iris */}
      <ellipse cx="63" cy="64.5" rx="6" ry="7" fill={c3} />
      {/* pupil */}
      <ellipse cx="63.5" cy="65.5" rx="3.5" ry="4" fill={c4} />
      {/* catch light */}
      <ellipse cx="67" cy="61" rx="2.8" ry="2.2" fill="white" opacity="0.92" />
      <ellipse cx="61" cy="68" rx="1.2" ry="1" fill="white" opacity="0.5" />
      {/* upper lid */}
      <path d="M52 58 Q62 54 72 58" stroke={c3} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* eyelashes */}
      <line x1="54" y1="57" x2="51" y2="53" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="61" y1="53" x2="61" y2="49" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="69" y1="55" x2="72" y2="52" stroke={c3} strokeWidth="1.6" strokeLinecap="round" />

      {/* ─── SMILE ────────────────────────────────────── */}
      <path d="M41 82 Q50 91 59 82" stroke="white" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* teeth hint */}
      <path d="M43 83 Q50 89 57 83" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.25" />
    </svg>
  );
}

/* ─── Small Joi face for avatar ─────────────────────────────────────────── */
function JoiFace({ size = 26, role = "customer" }: { size?: number; role?: JoiRole }) {
  const gold = role === "superadmin";
  const c1 = gold ? "#FFE066" : "#7DF0FF";
  const c2 = gold ? "#F5B700" : "#00CFFF";
  const c3 = gold ? "#9a6c00" : "#0B2D5B";
  const c4 = gold ? "#4a3000" : "#071a36";
  const id = `joiface-${role}-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id={`fg-${id}`} cx="35%" cy="28%" r="68%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="40%" stopColor={c2} />
          <stop offset="80%" stopColor={c3} />
          <stop offset="100%" stopColor={c4} />
        </radialGradient>
        <radialGradient id={`fs-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <circle cx="30" cy="30" r="29" fill={`url(#fg-${id})`} />
      <ellipse cx="20" cy="19" rx="9" ry="6" fill={`url(#fs-${id})`} opacity="0.7" />
      {/* cheeks */}
      <ellipse cx="14" cy="33" rx="6" ry="4" fill="#FF9EB5" opacity="0.5" />
      <ellipse cx="46" cy="33" rx="6" ry="4" fill="#FF9EB5" opacity="0.5" />
      {/* left eye */}
      <ellipse cx="22" cy="27" rx="6.5" ry="7.5" fill="white" />
      <ellipse cx="22.5" cy="28" rx="3.8" ry="4.5" fill={c3} />
      <ellipse cx="25" cy="25" rx="2" ry="1.6" fill="white" opacity="0.9" />
      <line x1="17" y1="21" x2="15" y2="18" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="22" y1="19" x2="22" y2="16" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="28" y1="21" x2="30" y2="18" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      {/* right eye */}
      <ellipse cx="38" cy="27" rx="6.5" ry="7.5" fill="white" />
      <ellipse cx="38.5" cy="28" rx="3.8" ry="4.5" fill={c3} />
      <ellipse cx="41" cy="25" rx="2" ry="1.6" fill="white" opacity="0.9" />
      <line x1="33" y1="21" x2="31" y2="18" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="38" y1="19" x2="38" y2="16" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="44" y1="21" x2="46" y2="18" stroke={c3} strokeWidth="1.2" strokeLinecap="round" />
      {/* smile */}
      <path d="M24 38 Q30 44 36 38" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─── Role config ─────────────────────────────────────────────────────────── */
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

/* ─── Admin Action Badge ─────────────────────────────────────────────────── */
interface AdminAction { type: string; payload: unknown; }
function AdminActionBadge({ action }: { action: AdminAction }) {
  const labels: Record<string, string> = {
    PRODUCT_ADDED: "✅ Product Added",
    SELLERS_LISTED: "📋 Sellers Listed",
    SELLER_ACTION: "✅ Seller Updated",
    SETTING_UPDATED: "⚙️ Setting Updated",
    STATS_FETCHED: "📊 Stats Retrieved",
    NAVIGATE: "🗺️ Navigated",
  };
  return (
    <div className="mt-1.5 inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-700 text-[11px] font-semibold px-2.5 py-1 rounded-full">
      {labels[action.type] ?? "✅ Action Executed"}
    </div>
  );
}

/* ─── Message type ───────────────────────────────────────────────────────── */
interface Message { role: "user" | "joi"; content: string; adminAction?: AdminAction; }

/* ─── Main Widget ─────────────────────────────────────────────────────────── */
export function JoiChatWidget({ userRole = "customer", defaultOpen = false }: JoiChatWidgetProps) {
  const config = ROLE_CONFIG[userRole];
  const [isOpen, setIsOpen]     = useState(defaultOpen);
  const [message, setMessage]   = useState("");
  const [messages, setMessages] = useState<Message[]>([{ role: "joi", content: config.greeting }]);
  const [sessionId, setSessionId] = useState<string>();
  const [tiltX, setTiltX]       = useState(0);
  const [tiltY, setTiltY]       = useState(0);
  const messagesEndRef  = useRef<HTMLDivElement>(null);
  const inputRef        = useRef<HTMLInputElement>(null);
  const joiRef          = useRef<HTMLDivElement>(null);
  const chatMutation    = useJoiChat();

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => { if (isOpen) setTimeout(() => inputRef.current?.focus(), 100); }, [isOpen]);

  /* ── Cursor tilt interaction ─────────────────────────────────────────── */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!joiRef.current || isOpen) return;
    const rect = joiRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.35) {
      setTiltX(dx * 18);
      setTiltY(-dy * 14);
    } else {
      setTiltX(0); setTiltY(0);
    }
  }, [isOpen]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  /* ── Send message ─────────────────────────────────────────────────────── */
  const handleSend = (text: string = message) => {
    if (!text.trim() || chatMutation.isPending) return;
    setMessages(prev => [...prev, { role: "user", content: text }]);
    setMessage("");
    chatMutation.mutate(
      { data: { message: text, sessionId, userRole } as never },
      {
        onSuccess: (data: { reply: string; sessionId: string; adminAction?: AdminAction }) => {
          setSessionId(data.sessionId);
          setMessages(prev => [...prev, { role: "joi", content: data.reply, adminAction: data.adminAction }]);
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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end select-none">

      {/* ── Chat Window ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.88 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="mb-4 w-[390px] max-w-[calc(100vw-2.5rem)] rounded-2xl border border-white/10 bg-white shadow-2xl shadow-primary/25 overflow-hidden flex flex-col"
            style={{ height: isElevated ? "570px" : "510px" }}
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${config.headerGradient} px-4 py-3 flex items-center gap-3`}>
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="shrink-0"
              >
                <JoiFace size={46} role={userRole} />
              </motion.div>
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins font-semibold text-white flex items-center gap-2 text-sm">
                  {config.label}
                  <motion.span
                    animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                  >✨</motion.span>
                </h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse inline-block" />
                  <span className="text-white/70 text-[11px]">Online · Powered by Joy!</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${config.badgeColor}`}>
                    <RoleIcon className="w-2.5 h-2.5" />
                    {config.badge}
                  </span>
                </div>
              </div>
              <Button
                variant="ghost" size="icon"
                className="text-white/70 hover:text-white hover:bg-white/10 shrink-0"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Elevated notice */}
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
                        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.12 }}
                        className="shrink-0"
                      >
                        <JoiFace size={26} role={userRole} />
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

              {/* Typing indicator */}
              {chatMutation.isPending && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start items-end gap-2"
                >
                  <JoiFace size={26} role={userRole} />
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                    {[0, 0.15, 0.3].map((d) => (
                      <motion.span
                        key={d}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: d }}
                        className="w-2 h-2 rounded-full bg-primary/60"
                      />
                    ))}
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
                {config.suggestions.map((s) => (
                  <motion.button
                    key={s}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(s)}
                    className="text-[11px] bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-full transition-colors font-medium flex items-center gap-1.5"
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    {s}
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

      {/* ── Floating Joi Character ─────────────────────────────────────── */}
      <div className="relative" ref={joiRef}>
        {/* Pulse rings (only when closed) */}
        {!isOpen && (
          <>
            <motion.div
              animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute inset-x-0 bottom-0 h-16 rounded-full"
              style={{ background: userRole === "superadmin" ? "rgba(245,183,0,0.35)" : "rgba(0,207,255,0.35)" }}
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.45 }}
              className="absolute inset-x-0 bottom-0 h-16 rounded-full"
              style={{ background: userRole === "superadmin" ? "rgba(245,183,0,0.2)" : "rgba(11,45,91,0.25)" }}
            />
          </>
        )}

        {/* Joi character button */}
        <motion.button
          animate={isOpen ? { y: 0 } : { y: [0, -7, 0] }}
          transition={{ duration: 3.2, repeat: isOpen ? 0 : Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => { setIsOpen(!isOpen); setTiltX(0); setTiltY(0); }}
          className="relative focus:outline-none"
          aria-label="Open Joi AI Assistant"
          style={{ filter: "drop-shadow(0 8px 24px rgba(0,207,255,0.45))" }}
        >
          <JoiCharacter width={72} role={userRole} tiltX={tiltX} tiltY={tiltY} />
        </motion.button>

        {/* Role badge */}
        {userRole === "superadmin" && !isOpen && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#F5B700] rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <Zap className="w-3 h-3 text-[#0B2D5B]" />
          </div>
        )}
        {userRole === "admin" && !isOpen && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            <Shield className="w-3 h-3 text-white" />
          </div>
        )}
        {(userRole === "customer" || userRole === "seller") && !isOpen && (
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute top-0 right-0 w-4 h-4 bg-accent rounded-full border-2 border-white shadow-sm"
          />
        )}

        {/* Tooltip */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="absolute right-full mr-3 bottom-8 bg-white text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg border border-primary/10 whitespace-nowrap pointer-events-none"
          >
            💙 Ask Joi!
            <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0"
              style={{ borderTop: "5px solid transparent", borderBottom: "5px solid transparent", borderLeft: "6px solid white" }} />
          </motion.div>
        )}
      </div>
    </div>
  );
}
