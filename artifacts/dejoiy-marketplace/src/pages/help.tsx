import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Search, Package, RefreshCcw, CreditCard, Store, Truck,
  UserCircle, BookOpen, FileText, MessageSquare, GraduationCap,
  ChevronRight, Phone, Mail, MapPin
} from "lucide-react";

const HELP_TOPICS = [
  { title: "Orders", icon: Package, desc: "Track, edit or cancel orders", href: "/help#orders" },
  { title: "Returns & Refunds", icon: RefreshCcw, desc: "Return items or check refund status", href: "/help#returns" },
  { title: "Payments", icon: CreditCard, desc: "Payment methods, invoices and issues", href: "/help#payments" },
  { title: "Seller Help", icon: Store, desc: "Selling on Dejoiy, payouts and policies", href: "/help#seller" },
  { title: "Delivery", icon: Truck, desc: "Shipping speeds, tracking and issues", href: "/help#delivery" },
  { title: "Account", icon: UserCircle, desc: "Manage password, email and addresses", href: "/help#account" },
];

const PORTAL_SECTIONS = [
  {
    title: "Training Center",
    icon: GraduationCap,
    desc: "Free and paid seller courses, certifications, and live workshops — built for Dejoiy partners.",
    href: "/training",
    color: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    tag: "50+ Courses",
  },
  {
    title: "Resources & Guides",
    icon: FileText,
    desc: "Download official PDFs, seller guides, policy documents, and presentation slides.",
    href: "/resources",
    color: "from-purple-500/10 to-pink-500/10",
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50",
    tag: "Slides & PDFs",
  },
  {
    title: "Messages & Emails",
    icon: MessageSquare,
    desc: "Access all buyer messages, seller communications, and system emails in one inbox.",
    href: "/messages",
    color: "from-primary/10 to-secondary/10",
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    tag: "Unified Inbox",
  },
  {
    title: "Digital Library",
    icon: BookOpen,
    desc: "Browse ebooks, audiobooks, and digital courses from verified authors.",
    href: "/library",
    color: "from-green-500/10 to-emerald-500/10",
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
    tag: "eBooks & Courses",
  },
];

const FAQS = [
  { q: "How do I track my order?", a: "Go to your account → Orders, enter your order ID or tracking number to get real-time status." },
  { q: "What is Dejoiy Express?", a: "Dejoiy Express offers same-day and next-day delivery on eligible products from verified sellers." },
  { q: "How do I become a seller?", a: "Click 'Become a Seller' in the header, fill in your store details, and start listing products. 10% commission, no setup fee." },
  { q: "How do I return a product?", a: "Visit Orders → select the order → click Return. Our team will arrange a pickup within 24 hours." },
  { q: "How long does a refund take?", a: "Refunds are processed within 5–7 business days after we receive the returned item." },
  { q: "How do I contact support?", a: "Email support-care@dejoiy.com or call 011 4659 4424. We are available 24/7." },
];

export default function HelpCenter() {
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter(
    f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">

        {/* Hero Search */}
        <section className="bg-primary py-20 text-white text-center px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-accent/10 rounded-full blur-3xl translate-y-1/2" />
          <div className="container mx-auto relative z-10 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold font-poppins">Hello. How can we help?</h1>
            <p className="text-blue-200 text-lg">Search our knowledge base or browse the sections below</p>
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for answers, topics, guides..."
                className="h-14 rounded-full pl-12 bg-white text-slate-900 border-none shadow-lg text-base focus-visible:ring-accent"
              />
            </div>
          </div>
        </section>

        {/* Help Topics */}
        <section className="py-14 container mx-auto px-4">
          <h2 className="text-2xl font-bold font-poppins mb-8 text-center">Browse Help Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {HELP_TOPICS.map((cat, i) => (
              <motion.a
                key={cat.title}
                href={cat.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group block"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <cat.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-bold text-lg mb-1">{cat.title}</h3>
                <p className="text-muted-foreground text-sm">{cat.desc}</p>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Portals & Resources */}
        <section className="py-14 bg-slate-50 px-4">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold font-poppins mb-2 text-center">Portals & Learning</h2>
            <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">
              Access our Training Center, resource library, messaging system, and digital library — all in one place.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {PORTAL_SECTIONS.map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <Link href={section.href}>
                    <div className={`bg-gradient-to-br ${section.color} border border-border/40 rounded-2xl p-5 hover:shadow-lg transition-all cursor-pointer group h-full`}>
                      <div className={`w-12 h-12 rounded-xl ${section.iconBg} flex items-center justify-center mb-4`}>
                        <section.icon className={`w-6 h-6 ${section.iconColor}`} />
                      </div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors">{section.title}</h3>
                        <span className="text-[10px] bg-white/70 border border-border/40 px-2 py-0.5 rounded-full font-medium whitespace-nowrap shrink-0">
                          {section.tag}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{section.desc}</p>
                      <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                        Open <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold font-poppins mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {filteredFaqs.map((faq, i) => (
              <div
                key={i}
                className="bg-card border border-border/50 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-sm hover:text-primary transition-colors"
                >
                  {faq.q}
                  <ChevronRight className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${openFaq === i ? "rotate-90" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground border-t border-border/40 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
            {filteredFaqs.length === 0 && (
              <p className="text-center text-muted-foreground py-8">No results for "{search}". Try a different term.</p>
            )}
          </div>
        </section>

        {/* Contact */}
        <section className="py-14 bg-primary text-white px-4">
          <div className="container mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold font-poppins">Still need help?</h2>
            <p className="text-blue-200">Our support team is here 24/7 — get in touch directly.</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-accent" />
                <span>support-care@dejoiy.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent" />
                <span>011 4659 4424</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent" />
                <span>New Delhi, India</span>
              </div>
            </div>
            <Button size="lg" className="rounded-full px-8 bg-accent text-primary font-bold hover:bg-accent/90">
              Contact Support
            </Button>
          </div>
        </section>

      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}
