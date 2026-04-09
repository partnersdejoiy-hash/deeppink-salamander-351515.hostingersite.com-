import { useState, useRef, useEffect } from "react";
import { useJoiChat } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import joiMascot from "@assets/Screenshot_2026-04-09_120239_1775756594060.png";

export function JoiChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{role: 'user' | 'joi', content: string}[]>([
    { role: 'joi', content: "Hi! I'm Joi! Your Dejoiy assistant. Looking for something awesome today? Powered by Joy!" }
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

    chatMutation.mutate({
      data: {
        message: text,
        sessionId
      }
    }, {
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
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[350px] max-w-[calc(100vw-3rem)] rounded-2xl border border-primary/10 bg-white shadow-2xl shadow-primary/20 overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center p-1">
                  <img src={joiMascot} alt="Joi" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-white">Joi Assistant</h3>
                  <p className="text-white/80 text-xs">Powered by Joy!</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20" onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-tr-sm' 
                      : 'bg-white border border-slate-100 text-slate-800 shadow-sm rounded-tl-sm'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))}
              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-primary/60 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 flex flex-wrap gap-2 bg-white">
                {["Find products", "Track order", "Help selling"].map((action) => (
                  <button
                    key={action}
                    onClick={() => handleSend(action)}
                    className="text-xs bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-full transition-colors font-medium flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3" />
                    {action}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask Joi anything..."
                  className="rounded-full border-slate-200 focus-visible:ring-primary/20"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="rounded-full shrink-0 bg-primary hover:bg-primary/90 text-white"
                  disabled={!message.trim() || chatMutation.isPending}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full shadow-2xl bg-white border-2 border-primary/10 overflow-hidden flex items-center justify-center relative group"
      >
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        <img src={joiMascot} alt="Chat with Joi" className="w-[120%] h-[120%] object-contain" />
        {/* Unread dot */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-accent rounded-full border-2 border-white" />
        )}
      </motion.button>
    </div>
  );
}