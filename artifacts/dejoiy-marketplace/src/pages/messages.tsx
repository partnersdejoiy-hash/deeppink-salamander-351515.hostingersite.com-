import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Mail, Send, Search, Inbox,
  Star, Trash2, Plus, X, User, Store, ArrowLeft,
  Check, CheckCheck, Paperclip, Filter
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

type MessageTab = "inbox" | "sent" | "starred" | "emails";
type SenderType = "buyer" | "seller" | "system";

interface Message {
  id: number;
  from: string;
  fromType: SenderType;
  to: string;
  toType: SenderType;
  subject: string;
  preview: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  isStarred: boolean;
  type: "message" | "email";
  thread: { from: string; body: string; timestamp: string; isSelf: boolean }[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1, from: "Arjun Kumar", fromType: "buyer", to: "TechBazaar India", toType: "seller",
    subject: "Query about Smartphone Pro Max", preview: "Hi, I wanted to ask about the warranty period...",
    body: "Hi, I wanted to ask about the warranty period for the Smartphone Pro Max 25. Does it cover international repairs?",
    timestamp: "2h ago", isRead: false, isStarred: true, type: "message",
    thread: [
      { from: "Arjun Kumar", body: "Hi, I wanted to ask about the warranty period for the Smartphone Pro Max 25. Does it cover international repairs?", timestamp: "2h ago", isSelf: false },
    ]
  },
  {
    id: 2, from: "Dejoiy Support", fromType: "system", to: "TechBazaar India", toType: "seller",
    subject: "Your seller account has been verified ✓", preview: "Congratulations! Your store TechBazaar India has been verified...",
    body: "Congratulations! Your store TechBazaar India has been verified. You can now list unlimited products and access Express delivery.",
    timestamp: "Yesterday", isRead: true, isStarred: false, type: "email",
    thread: [
      { from: "Dejoiy Support", body: "Congratulations! Your store TechBazaar India has been verified. You can now list unlimited products and access Express delivery.", timestamp: "Yesterday", isSelf: false },
    ]
  },
  {
    id: 3, from: "Deepak Verma", fromType: "buyer", to: "TechBazaar India", toType: "seller",
    subject: "Return request for Order #3", preview: "Hello, I received the headphones but one ear cup has a defect...",
    body: "Hello, I received the headphones but one ear cup has a defect. I'd like to initiate a return. Order #3, TRK1003.",
    timestamp: "Apr 8", isRead: true, isStarred: false, type: "message",
    thread: [
      { from: "Deepak Verma", body: "Hello, I received the headphones but one ear cup has a defect. I'd like to initiate a return. Order #3, TRK1003.", timestamp: "Apr 8", isSelf: false },
      { from: "You", body: "Hi Deepak, we're sorry to hear that! Please share a photo of the defect and we'll arrange a pickup within 24 hours.", timestamp: "Apr 8", isSelf: true },
      { from: "Deepak Verma", body: "Thank you! I'll send the photo shortly. Really appreciate the quick response.", timestamp: "Apr 8", isSelf: false },
    ]
  },
  {
    id: 4, from: "Dejoiy Finance", fromType: "system", to: "TechBazaar India", toType: "seller",
    subject: "Payout of ₹48,200 processed", preview: "Your weekly payout of ₹48,200 has been transferred to your HDFC...",
    body: "Your weekly payout of ₹48,200 has been transferred to your HDFC Bank account ••••6721. It should reflect within 2 business days.",
    timestamp: "Apr 7", isRead: true, isStarred: true, type: "email",
    thread: [
      { from: "Dejoiy Finance", body: "Your weekly payout of ₹48,200 has been transferred to your HDFC Bank account ••••6721. It should reflect within 2 business days.", timestamp: "Apr 7", isSelf: false },
    ]
  },
  {
    id: 5, from: "Sneha Patel", fromType: "buyer", to: "TechBazaar India", toType: "seller",
    subject: "Is the watch available in black?", preview: "Hi! I love the Smart Fitness Watch listed on your store...",
    body: "Hi! I love the Smart Fitness Watch listed on your store. Is it available in black colour? Also, is there a student discount?",
    timestamp: "Apr 6", isRead: false, isStarred: false, type: "message",
    thread: [
      { from: "Sneha Patel", body: "Hi! I love the Smart Fitness Watch listed on your store. Is it available in black colour? Also, is there a student discount?", timestamp: "Apr 6", isSelf: false },
    ]
  },
];

const AVATAR_COLORS: Record<SenderType, string> = {
  buyer: "bg-blue-500",
  seller: "bg-green-600",
  system: "bg-slate-600",
};

function getInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [activeTab, setActiveTab] = useState<MessageTab>("inbox");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [compose, setCompose] = useState({ to: "", subject: "", body: "", type: "message" as "message" | "email" });
  const { toast } = useToast();

  const selected = messages.find(m => m.id === selectedId) || null;

  const filtered = messages.filter(m => {
    const matchSearch = m.from.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.preview.toLowerCase().includes(search.toLowerCase());
    if (activeTab === "inbox") return matchSearch && m.toType === "seller";
    if (activeTab === "sent") return matchSearch && m.fromType === "seller";
    if (activeTab === "starred") return matchSearch && m.isStarred;
    if (activeTab === "emails") return matchSearch && m.type === "email";
    return matchSearch;
  });

  const handleSelect = (id: number) => {
    setSelectedId(id);
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isRead: true } : m));
    setReplyText("");
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selected) return;
    setMessages(prev => prev.map(m =>
      m.id === selected.id
        ? { ...m, thread: [...m.thread, { from: "You", body: replyText, timestamp: "Just now", isSelf: true }] }
        : m
    ));
    setReplyText("");
    toast({ title: "Reply sent!" });
  };

  const handleStar = (id: number) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, isStarred: !m.isStarred } : m));
  };

  const handleDelete = (id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    if (selectedId === id) setSelectedId(null);
    toast({ title: "Message deleted" });
  };

  const handleCompose = () => {
    if (!compose.to.trim() || !compose.subject.trim()) {
      toast({ title: "To and Subject are required", variant: "destructive" });
      return;
    }
    const newMsg: Message = {
      id: Date.now(),
      from: "TechBazaar India",
      fromType: "seller",
      to: compose.to,
      toType: "buyer",
      subject: compose.subject,
      preview: compose.body.slice(0, 60) || "No content",
      body: compose.body,
      timestamp: "Just now",
      isRead: true,
      isStarred: false,
      type: compose.type,
      thread: [{ from: "You", body: compose.body, timestamp: "Just now", isSelf: true }],
    };
    setMessages(prev => [newMsg, ...prev]);
    setCompose({ to: "", subject: "", body: "", type: "message" });
    setShowCompose(false);
    toast({ title: "Message sent!", description: `To: ${compose.to}` });
  };

  const unread = messages.filter(m => !m.isRead && m.toType === "seller").length;

  const TABS = [
    { id: "inbox" as MessageTab, label: "Inbox", icon: Inbox },
    { id: "sent" as MessageTab, label: "Sent", icon: Send },
    { id: "starred" as MessageTab, label: "Starred", icon: Star },
    { id: "emails" as MessageTab, label: "Emails", icon: Mail },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">

        {/* Header */}
        <section className="bg-primary text-white py-10 px-4">
          <div className="container mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold font-poppins flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-accent" />
                Messages &amp; Emails
              </h1>
              <p className="text-blue-200 mt-1">All buyer messages, seller communications, and system emails — in one place.</p>
            </div>
            <Button onClick={() => setShowCompose(true)} className="bg-accent text-primary font-bold rounded-full gap-2 px-6">
              <Plus className="w-4 h-4" /> Compose
            </Button>
          </div>
        </section>

        <section className="container mx-auto px-4 py-6">
          <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden min-h-[600px] flex flex-col md:flex-row">

            {/* Left: Sidebar */}
            <div className={`w-full md:w-72 border-r border-border/40 flex flex-col ${selected && "hidden md:flex"}`}>
              {/* Tabs */}
              <div className="p-3 border-b border-border/40 grid grid-cols-4 gap-1">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setSelectedId(null); }}
                    className={`flex flex-col items-center gap-0.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                      activeTab === tab.id ? "bg-primary/10 text-primary" : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                    {tab.id === "inbox" && unread > 0 && (
                      <span className="bg-primary text-white rounded-full text-[10px] px-1.5 py-0.5 font-bold">{unread}</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="p-3 border-b border-border/40">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="pl-9 h-8 rounded-full text-sm bg-muted/40 border-none" />
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto divide-y divide-border/30">
                {filtered.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground text-sm">
                    <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-30" />
                    No messages found
                  </div>
                )}
                {filtered.map((msg) => (
                  <div
                    key={msg.id}
                    onClick={() => handleSelect(msg.id)}
                    className={`p-3 cursor-pointer hover:bg-slate-50 transition-colors ${selectedId === msg.id ? "bg-primary/5 border-l-2 border-primary" : ""} ${!msg.isRead ? "bg-blue-50/40" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-full ${AVATAR_COLORS[msg.fromType]} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                        {getInitials(msg.from)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                          <span className={`text-sm truncate ${!msg.isRead ? "font-bold" : "font-medium"}`}>{msg.from}</span>
                          <span className="text-xs text-muted-foreground shrink-0 ml-1">{msg.timestamp}</span>
                        </div>
                        <p className={`text-xs truncate ${!msg.isRead ? "text-slate-700 font-semibold" : "text-muted-foreground"}`}>{msg.subject}</p>
                        <p className="text-xs text-muted-foreground truncate">{msg.preview}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5 ml-12">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        msg.type === "email" ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"
                      }`}>
                        {msg.type === "email" ? "Email" : "Message"}
                      </span>
                      {!msg.isRead && <span className="w-1.5 h-1.5 bg-primary rounded-full" />}
                      {msg.isStarred && <Star className="w-3 h-3 text-amber-400 fill-current" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Thread */}
            <div className={`flex-1 flex flex-col ${!selected && "hidden md:flex"}`}>
              {!selected ? (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
                  <MessageSquare className="w-16 h-16 opacity-20" />
                  <p className="text-lg font-medium">Select a message to read</p>
                  <p className="text-sm text-center max-w-xs">All buyer messages, system emails, and sent communications are stored here securely.</p>
                </div>
              ) : (
                <>
                  {/* Thread header */}
                  <div className="p-4 border-b border-border/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button className="md:hidden p-1" onClick={() => setSelectedId(null)}>
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <div className={`w-10 h-10 rounded-full ${AVATAR_COLORS[selected.fromType]} text-white text-sm font-bold flex items-center justify-center shrink-0`}>
                        {getInitials(selected.from)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{selected.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {selected.fromType === "buyer" ? <User className="w-3 h-3 inline mr-1" /> : <Store className="w-3 h-3 inline mr-1" />}
                          {selected.from} → {selected.to}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleStar(selected.id)} className={`p-2 rounded-lg hover:bg-muted transition-colors ${selected.isStarred ? "text-amber-400" : "text-muted-foreground"}`}>
                        <Star className={`w-4 h-4 ${selected.isStarred ? "fill-current" : ""}`} />
                      </button>
                      <button onClick={() => handleDelete(selected.id)} className="p-2 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Thread messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <AnimatePresence initial={false}>
                      {selected.thread.map((msg, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex gap-3 ${msg.isSelf ? "flex-row-reverse" : ""}`}
                        >
                          <div className={`w-8 h-8 rounded-full ${msg.isSelf ? "bg-primary" : AVATAR_COLORS[selected.fromType]} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                            {getInitials(msg.from)}
                          </div>
                          <div className={`max-w-[70%] ${msg.isSelf ? "items-end" : "items-start"} flex flex-col gap-1`}>
                            <div className={`rounded-2xl px-4 py-3 text-sm ${
                              msg.isSelf
                                ? "bg-primary text-white rounded-tr-sm"
                                : "bg-slate-100 text-slate-800 rounded-tl-sm"
                            }`}>
                              {msg.body}
                            </div>
                            <div className={`flex items-center gap-1 text-xs text-muted-foreground ${msg.isSelf ? "flex-row-reverse" : ""}`}>
                              <span>{msg.timestamp}</span>
                              {msg.isSelf && <CheckCheck className="w-3.5 h-3.5 text-primary" />}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Reply box */}
                  <div className="p-4 border-t border-border/40 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-white rounded-full border border-border/60 flex items-center px-4 pr-2 gap-2">
                        <input
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleSendReply()}
                          placeholder="Type a reply..."
                          className="flex-1 py-2.5 text-sm bg-transparent outline-none"
                        />
                        <button className="p-1.5 text-muted-foreground hover:text-primary">
                          <Paperclip className="w-4 h-4" />
                        </button>
                      </div>
                      <Button onClick={handleSendReply} disabled={!replyText.trim()} size="icon" className="rounded-full bg-primary text-white w-10 h-10 shrink-0">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* Compose Modal */}
      <AnimatePresence>
        {showCompose && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="bg-primary px-5 py-4 flex items-center justify-between">
                <h2 className="text-white font-bold flex items-center gap-2"><Plus className="w-5 h-5" /> New Message</h2>
                <button onClick={() => setShowCompose(false)} className="text-white/80 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input value={compose.to} onChange={(e) => setCompose(c => ({ ...c, to: e.target.value }))} placeholder="To (name or email)" />
                  </div>
                  <select
                    value={compose.type}
                    onChange={(e) => setCompose(c => ({ ...c, type: e.target.value as "message" | "email" }))}
                    className="h-10 px-3 rounded-lg border border-input text-sm bg-background w-32"
                  >
                    <option value="message">Message</option>
                    <option value="email">Email</option>
                  </select>
                </div>
                <Input value={compose.subject} onChange={(e) => setCompose(c => ({ ...c, subject: e.target.value }))} placeholder="Subject" />
                <textarea
                  value={compose.body}
                  onChange={(e) => setCompose(c => ({ ...c, body: e.target.value }))}
                  placeholder="Write your message..."
                  className="w-full min-h-[140px] rounded-lg border border-input px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <div className="flex gap-3 pt-1">
                  <Button variant="outline" className="flex-1" onClick={() => setShowCompose(false)}>Cancel</Button>
                  <Button className="flex-1 bg-primary text-white gap-2" onClick={handleCompose}>
                    <Send className="w-4 h-4" /> Send
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <JoiChatWidget />
      <Footer />
    </div>
  );
}
