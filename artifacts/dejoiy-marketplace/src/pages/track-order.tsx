import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package, Search, CheckCircle, Truck, RotateCcw,
  Clock, MapPin, Phone, Mail, ChevronRight, AlertCircle
} from "lucide-react";

type TrackStatus = "idle" | "loading" | "found" | "not-found";

interface OrderStep {
  label: string;
  desc: string;
  time: string;
  done: boolean;
  active: boolean;
}

interface OrderResult {
  orderId: string;
  product: string;
  seller: string;
  amount: string;
  status: "processing" | "shipped" | "out-for-delivery" | "delivered" | "cancelled";
  estimatedDelivery: string;
  address: string;
  steps: OrderStep[];
}

// Demo order data — in production this hits the real orders API
const DEMO_ORDERS: Record<string, OrderResult> = {
  "DJY-2025-001": {
    orderId: "DJY-2025-001",
    product: "Smartphone Pro Max 25 (128GB, Midnight Blue)",
    seller: "TechBazaar India",
    amount: "₹54,999",
    status: "shipped",
    estimatedDelivery: "April 11, 2026",
    address: "Flat 4B, Sunrise Apartments, Rohini, New Delhi — 110085",
    steps: [
      { label: "Order Placed",     desc: "Your order was confirmed",               time: "Apr 8, 10:32 AM",  done: true,  active: false },
      { label: "Processing",       desc: "Seller is preparing your order",          time: "Apr 8, 2:00 PM",   done: true,  active: false },
      { label: "Shipped",          desc: "Handed to Dejoiy Express logistics",      time: "Apr 9, 9:15 AM",   done: true,  active: true  },
      { label: "Out for Delivery", desc: "Arriving at your address today",          time: "Expected: Apr 11", done: false, active: false },
      { label: "Delivered",        desc: "Package delivered successfully",          time: "—",                done: false, active: false },
    ],
  },
  "DJY-2025-002": {
    orderId: "DJY-2025-002",
    product: "Ethnic Kurta Set (Size M, Sky Blue)",
    seller: "FashionHub Delhi",
    amount: "₹2,299",
    status: "delivered",
    estimatedDelivery: "Delivered on April 7, 2026",
    address: "23, MG Road, Connaught Place, New Delhi — 110001",
    steps: [
      { label: "Order Placed",     desc: "Your order was confirmed",               time: "Apr 4, 3:00 PM",   done: true, active: false },
      { label: "Processing",       desc: "Seller prepared your order",             time: "Apr 4, 6:00 PM",   done: true, active: false },
      { label: "Shipped",          desc: "Handed to Dejoiy Express logistics",     time: "Apr 5, 10:00 AM",  done: true, active: false },
      { label: "Out for Delivery", desc: "Package was out for delivery",           time: "Apr 7, 8:30 AM",   done: true, active: false },
      { label: "Delivered",        desc: "Package delivered successfully",         time: "Apr 7, 1:45 PM",   done: true, active: true  },
    ],
  },
  "DJY-2025-003": {
    orderId: "DJY-2025-003",
    product: "Ceramic Vase Set (Set of 3, Terracotta)",
    seller: "HomeDecor Studio",
    amount: "₹1,899",
    status: "processing",
    estimatedDelivery: "April 13, 2026",
    address: "12, Lajpat Nagar II, New Delhi — 110024",
    steps: [
      { label: "Order Placed",     desc: "Your order was confirmed",               time: "Apr 9, 11:00 AM",  done: true,  active: false },
      { label: "Processing",       desc: "Seller is preparing your order",         time: "In progress…",     done: false, active: true  },
      { label: "Shipped",          desc: "Handed to Dejoiy Express logistics",     time: "—",                done: false, active: false },
      { label: "Out for Delivery", desc: "Arriving at your address",               time: "—",                done: false, active: false },
      { label: "Delivered",        desc: "Package delivered successfully",         time: "—",                done: false, active: false },
    ],
  },
};

const STATUS_META: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  processing:       { label: "Processing",       color: "text-amber-700",  bg: "bg-amber-50 border-amber-200",  icon: Clock },
  shipped:          { label: "Shipped",           color: "text-blue-700",   bg: "bg-blue-50 border-blue-200",    icon: Truck },
  "out-for-delivery":{ label: "Out for Delivery", color: "text-purple-700", bg: "bg-purple-50 border-purple-200", icon: Truck },
  delivered:        { label: "Delivered",         color: "text-green-700",  bg: "bg-green-50 border-green-200",  icon: CheckCircle },
  cancelled:        { label: "Cancelled",         color: "text-red-700",    bg: "bg-red-50 border-red-200",      icon: RotateCcw },
};

export default function TrackOrder() {
  const [orderId, setOrderId]     = useState("");
  const [contact, setContact]     = useState("");
  const [status, setStatus]       = useState<TrackStatus>("idle");
  const [result, setResult]       = useState<OrderResult | null>(null);
  const [error, setError]         = useState("");

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!orderId.trim() || !contact.trim()) {
      setError("Please fill in both fields.");
      return;
    }
    setStatus("loading");

    // Simulate API call with 1.2s delay
    setTimeout(() => {
      const found = DEMO_ORDERS[orderId.trim().toUpperCase()];
      if (found) {
        setResult(found);
        setStatus("found");
      } else {
        setResult(null);
        setStatus("not-found");
      }
    }, 1200);
  };

  const reset = () => {
    setStatus("idle");
    setResult(null);
    setOrderId("");
    setContact("");
    setError("");
  };

  const meta = result ? STATUS_META[result.status] : null;
  const StatusIcon = meta?.icon ?? Package;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 text-white text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-6">
              <Package className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-3">Track Your Order</h1>
            <p className="text-blue-200 text-lg max-w-md mx-auto">
              Enter your order ID and contact details to get live status updates.
            </p>
          </div>
        </section>

        {/* Search Form */}
        <section className="py-14 px-4">
          <div className="max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-border/50 rounded-2xl shadow-lg shadow-black/5 p-8"
            >
              <h2 className="text-xl font-bold font-poppins mb-6">Enter Order Details</h2>
              <form onSubmit={handleTrack} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-foreground">
                    Order ID <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Package className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="e.g. DJY-2025-001"
                      className="pl-10 h-11 rounded-xl font-mono text-sm uppercase"
                      disabled={status === "loading"}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Find your order ID in your confirmation email</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1.5 text-foreground">
                    Email Address or Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@email.com or 9876543210"
                      className="pl-10 h-11 rounded-xl"
                      disabled={status === "loading"}
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-primary text-white font-semibold text-sm gap-2"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                      />
                      Tracking your order...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Track Order
                    </>
                  )}
                </Button>

                <div className="text-center text-xs text-muted-foreground pt-1">
                  Try: <button type="button" onClick={() => { setOrderId("DJY-2025-001"); setContact("customer@email.com"); }} className="text-primary hover:underline font-medium">DJY-2025-001</button>
                  {" · "}
                  <button type="button" onClick={() => { setOrderId("DJY-2025-002"); setContact("customer@email.com"); }} className="text-primary hover:underline font-medium">DJY-2025-002</button>
                  {" · "}
                  <button type="button" onClick={() => { setOrderId("DJY-2025-003"); setContact("customer@email.com"); }} className="text-primary hover:underline font-medium">DJY-2025-003</button>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        {/* Result */}
        <AnimatePresence>
          {status === "not-found" && (
            <motion.section
              key="not-found"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pb-16 px-4"
            >
              <div className="max-w-xl mx-auto bg-red-50 border border-red-100 rounded-2xl p-8 text-center">
                <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2 text-red-800">Order Not Found</h3>
                <p className="text-red-700 text-sm mb-6">
                  We couldn't find an order matching <strong>{orderId}</strong>. Please double-check your order ID and contact details.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button variant="outline" onClick={reset} className="rounded-xl">Try Again</Button>
                  <a href="mailto:support-care@dejoiy.com">
                    <Button className="rounded-xl bg-primary text-white">Contact Support</Button>
                  </a>
                </div>
              </div>
            </motion.section>
          )}

          {status === "found" && result && meta && (
            <motion.section
              key="found"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pb-20 px-4"
            >
              <div className="max-w-2xl mx-auto space-y-5">

                {/* Status Banner */}
                <motion.div
                  initial={{ scale: 0.97 }}
                  animate={{ scale: 1 }}
                  className={`rounded-2xl border p-5 flex items-center gap-4 ${meta.bg}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/70 ${meta.color}`}>
                    <StatusIcon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Order Status</p>
                    <h3 className={`text-xl font-bold font-poppins ${meta.color}`}>{meta.label}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {result.status === "delivered" ? "✅ " : "📦 "}{result.estimatedDelivery}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">Order ID</p>
                    <p className="font-mono font-bold text-sm">{result.orderId}</p>
                  </div>
                </motion.div>

                {/* Order Info */}
                <div className="bg-white border border-border/50 rounded-2xl shadow-sm p-6 space-y-4">
                  <h3 className="font-bold text-base">Order Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <Package className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Product</p>
                        <p className="font-semibold">{result.product}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ChevronRight className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Seller</p>
                        <p className="font-semibold">{result.seller}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Delivery Address</p>
                        <p className="font-semibold">{result.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 pt-1 border-t border-border/40">
                      <div className="w-4 h-4 shrink-0" />
                      <div className="flex items-center justify-between w-full">
                        <p className="text-muted-foreground text-xs">Order Total</p>
                        <p className="font-bold text-primary text-base">{result.amount}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tracking Timeline */}
                <div className="bg-white border border-border/50 rounded-2xl shadow-sm p-6">
                  <h3 className="font-bold text-base mb-6">Shipment Tracking</h3>
                  <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-border/40" />

                    <div className="space-y-6">
                      {result.steps.map((step, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="flex items-start gap-4 relative pl-12"
                        >
                          {/* Circle */}
                          <div className={`absolute left-3 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 ${
                            step.done
                              ? "bg-primary border-primary"
                              : step.active
                              ? "bg-white border-primary animate-pulse"
                              : "bg-white border-border"
                          }`}>
                            {step.done && <CheckCircle className="w-3 h-3 text-white" />}
                            {step.active && !step.done && (
                              <div className="w-2 h-2 rounded-full bg-primary" />
                            )}
                          </div>

                          <div className={`flex-1 pb-1 ${!step.done && !step.active ? "opacity-50" : ""}`}>
                            <div className="flex items-center justify-between gap-4">
                              <p className={`font-semibold text-sm ${step.active ? "text-primary" : step.done ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                                {step.active && <span className="ml-2 text-xs font-normal bg-primary/10 text-primary px-2 py-0.5 rounded-full">Current</span>}
                              </p>
                              <p className="text-xs text-muted-foreground shrink-0">{step.time}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Help */}
                <div className="bg-slate-50 border border-border/40 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
                  <div>
                    <p className="font-semibold text-sm">Need help with this order?</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Our support team is available 24/7</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <a href="tel:01146594424">
                      <Button variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs h-8">
                        <Phone className="w-3.5 h-3.5" /> 011 4659 4424
                      </Button>
                    </a>
                    <a href="mailto:support-care@dejoiy.com">
                      <Button variant="outline" size="sm" className="rounded-xl gap-1.5 text-xs h-8">
                        <Mail className="w-3.5 h-3.5" /> Email Support
                      </Button>
                    </a>
                    <Button variant="ghost" size="sm" onClick={reset} className="rounded-xl text-xs h-8 text-muted-foreground">
                      Track Another
                    </Button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
