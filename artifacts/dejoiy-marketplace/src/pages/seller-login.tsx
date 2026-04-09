import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Store, ArrowLeft, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import dejoiyLogo from "@assets/537123ce-3c77-4a15-9f68-2d146f759971_1775756561579.png";

function JoiBallSmall() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      style={{
        width: 64,
        height: 64,
        borderRadius: "50%",
        background: "radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%)",
        boxShadow: "0 8px 32px rgba(0,207,255,0.5), inset -4px -4px 12px rgba(0,0,0,0.4), inset 3px 3px 8px rgba(255,255,255,0.25)",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div style={{ position: "absolute", top: "12%", left: "18%", width: "35%", height: "22%", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 100%)" }} />
    </motion.div>
  );
}

export default function SellerLogin() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [tab, setTab] = useState<"signin" | "register">("signin");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ storeName: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    if (tab === "register" && !form.storeName) {
      toast({ title: "Store name is required", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: tab === "signin" ? "Welcome to your Seller Portal!" : "Seller account created!",
        description: "Redirecting to your dashboard…"
      });
      navigate("/seller-dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-[#0B2D5B]">
      {/* Left panel — Seller branding */}
      <div className="hidden lg:flex flex-col justify-between w-[42%] bg-[#071a36] text-white p-12 relative overflow-hidden border-r border-white/5">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#00CFFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-[#F5B700]/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          <Link href="/">
            <img src={dejoiyLogo} alt="Dejoiy" className="h-10 object-contain brightness-0 invert" />
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <JoiBallSmall />

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#F5B700]/10 border border-[#F5B700]/30 px-3 py-1.5 rounded-full">
              <Store className="w-4 h-4 text-[#F5B700]" />
              <span className="text-[#F5B700] text-xs font-semibold tracking-wider uppercase">Seller Portal</span>
            </div>
            <h2 className="text-4xl font-extrabold font-poppins leading-tight">
              Your business, <br />
              <span className="text-[#00CFFF]">your dashboard.</span>
            </h2>
            <p className="text-blue-300 text-base leading-relaxed">
              Manage your store, track orders, hire staff, and grow your brand — all from one powerful seller hub.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: TrendingUp, title: "Real-time Analytics", desc: "Monitor revenue, orders and top products" },
              { icon: Users, title: "Staff & Roles", desc: "Hire and manage your team with permissions" },
              { icon: ShieldCheck, title: "Verified Seller Badge", desc: "Build trust with the Dejoiy verification mark" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#00CFFF]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{item.title}</p>
                  <p className="text-blue-400 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-slate-600 text-xs">
          &copy; {new Date().getFullYear()} Dejoiy Marketplace. Seller Portal v2.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">

          <div className="flex lg:hidden justify-start mb-4">
            <img src={dejoiyLogo} alt="Dejoiy" className="h-8 object-contain brightness-0 invert" />
          </div>

          <div>
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-blue-400 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Marketplace
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#F5B700]/20 flex items-center justify-center">
                <Store className="w-5 h-5 text-[#F5B700]" />
              </div>
              <span className="text-[#F5B700] text-xs font-semibold tracking-widest uppercase">Seller Portal</span>
            </div>
            <h1 className="text-2xl font-bold font-poppins text-white">
              {tab === "signin" ? "Sign in to your store" : "Register as a seller"}
            </h1>
            <p className="text-blue-300 mt-1 text-sm">
              {tab === "signin"
                ? "Access your seller dashboard and manage your business"
                : "Start selling on India's fastest-growing marketplace"}
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex bg-white/5 rounded-xl p-1 gap-1 border border-white/10">
            {(["signin", "register"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  tab === t
                    ? "bg-[#F5B700] text-[#0B2D5B] shadow"
                    : "text-blue-300 hover:text-white"
                }`}
              >
                {t === "signin" ? "Sign In" : "Register Store"}
              </button>
            ))}
          </div>

          <motion.form
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {tab === "register" && (
              <div className="space-y-1.5">
                <Label className="text-blue-200">Store Name</Label>
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                  <Input
                    placeholder="e.g. TechBazaar India"
                    className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-blue-400 focus-visible:ring-[#F5B700]/50"
                    value={form.storeName}
                    onChange={(e) => setForm(f => ({ ...f, storeName: e.target.value }))}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-blue-200">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                <Input
                  type="email"
                  placeholder="store@example.com"
                  className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-blue-400 focus-visible:ring-[#F5B700]/50"
                  value={form.email}
                  onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-blue-200">Password</Label>
                {tab === "signin" && (
                  <button type="button" className="text-xs text-[#F5B700] hover:underline">Forgot password?</button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                <Input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-9 pr-10 bg-white/5 border-white/10 text-white placeholder:text-blue-400 focus-visible:ring-[#F5B700]/50"
                  value={form.password}
                  onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-400 hover:text-white"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {tab === "register" && (
              <p className="text-xs text-blue-400">
                By registering, you agree to Dejoiy's{" "}
                <Link href="/help" className="text-[#F5B700] hover:underline">Seller Terms</Link>{" "}
                and{" "}
                <Link href="/help" className="text-[#F5B700] hover:underline">Commission Policy (10%)</Link>.
              </p>
            )}

            <Button
              type="submit"
              className="w-full bg-[#F5B700] hover:bg-[#e0a900] text-[#0B2D5B] h-12 rounded-xl font-bold text-base"
              disabled={loading}
            >
              {loading ? "Please wait..." : tab === "signin" ? "Access Seller Portal" : "Register My Store"}
            </Button>
          </motion.form>

          {/* Customer link */}
          <div className="text-center pt-4 border-t border-white/10">
            <p className="text-sm text-blue-400">
              Shopping as a customer?{" "}
              <Link href="/login" className="text-[#00CFFF] font-semibold hover:underline">
                Customer Login →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
