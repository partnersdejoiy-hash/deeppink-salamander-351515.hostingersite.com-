import { useState, useRef, useEffect } from "react";
import { useJoiChat } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
      {/* Shine */}
      <div style={{
        position: "absolute",
        top: "12%",
        left: "18%",
        width: "35%",
        height: "22%",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 100%)",
      }} />
    </div>
  );
}

export function JoiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{role: 'user' | 'joi', content: string}[]>([
    { role: 'joi', content: "Hi! I'm Joi! Your Dejoiy assistant. Looking for something awesome today? Powered by Joy! 💙" }
  ]);
  const [sessionId, setSessionId] = useState<string>();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatMutation = useJoiChat();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text: string = message) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setMessage("");

    chatMutation.mutate({ data: { message: text, sessionId } }, {
      onSuccess: (data) => {
        setSessionId(data.sessionId);
        setMessages(prev => [...prev, { role: 'joi', content: data.reply }]);
      },
      onError: () => {
        setMessages(prev => [...prev, { role: 'joi', content: "Oops! My circuits got a little tangled. Try again? 💙" }]);
      }
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="mb-4 w-[360px] max-w-[calc(100vw-3rem)] rounded-2xl border border-primary/10 bg-white shadow-2xl shadow-primary/20 overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <JoiBall size={38} />
                </motion.div>
                <div>
                  <h3 className="font-poppins font-semibold text-white flex items-center gap-1.5">
                    Joi Assistant
                    <motion.span
                      animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    >
                      ✨
                    </motion.span>
                  </h3>
                  <p className="text-white/80 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse" />
                    Online · Powered by Joy!
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'joi' && (
                      <motion.div
                        animate={{ y: [0, -2, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        className="shrink-0"
                      >
                        <JoiBall size={24} />
                      </motion.div>
                    )}
                    <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-primary text-white rounded-tr-sm'
                        : 'bg-white border border-slate-100 text-slate-800 shadow-sm rounded-tl-sm'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.content}</p>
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
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-primary/50 inline-block" />
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }} className="w-2 h-2 rounded-full bg-primary/70 inline-block" />
                    <motion.span animate={{ y: [0,-4,0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }} className="w-2 h-2 rounded-full bg-primary inline-block" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="px-4 py-2 flex flex-wrap gap-2 bg-white border-t border-slate-100"
              >
                {["Find products", "Track my order", "Help with selling", "Contact support"].map((action) => (
                  <motion.button
                    key={action}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleSend(action)}
                    className="text-xs bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-full transition-colors font-medium flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3" />
                    {action}
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* Input */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask Joi anything..."
                  className="rounded-full border-slate-200 focus-visible:ring-primary/20"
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

      {/* Floating Joi Ball Button */}
      <div className="relative">
        {/* Pulse ring */}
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
            background: "radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%)",
            boxShadow: "0 8px 32px rgba(0,207,255,0.5), inset -4px -4px 12px rgba(0,0,0,0.4), inset 3px 3px 8px rgba(255,255,255,0.25)",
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
          <div
            className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-6 h-3"
            style={{
              borderBottom: "2.5px solid white",
              borderLeft: "2.5px solid white",
              borderRight: "2.5px solid white",
              borderRadius: "0 0 20px 20px",
            }}
          />
          {/* Shine */}
          <div className="absolute top-[10%] left-[22%] w-[30%] h-[18%] rounded-full opacity-70"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 100%)" }} />
        </motion.button>

        {/* Unread dot */}
        {!isOpen && (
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
