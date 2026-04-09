import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import dejoiyLogo from "@assets/537123ce-3c77-4a15-9f68-2d146f759971_1775756561579.png";

export default function CustomerLogin() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: tab === "signin" ? "Welcome back!" : "Account created!", description: "You are now logged in." });
      navigate("/marketplace");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-[#0B2D5B] text-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B2D5B] via-[#0F172A] to-[#0B2D5B]" />
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#00CFFF]/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-[#F5B700]/10 blur-3xl" />

        <div className="relative z-10">
          <Link href="/">
            <img src={dejoiyLogo} alt="Dejoiy" className="h-10 object-contain brightness-0 invert" />
          </Link>
        </div>

        <div className="relative z-10 space-y-6">
          {/* Animated shopping bag icon */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur flex items-center justify-center"
          >
            <ShoppingBag className="w-12 h-12 text-[#F5B700]" />
          </motion.div>
          <h2 className="text-4xl font-extrabold font-poppins leading-tight">
            Shop smarter. <br />
            <span className="text-[#F5B700]">Powered by Joy.</span>
          </h2>
          <p className="text-blue-200 text-lg">
            Access millions of products, track your orders, and enjoy personalised recommendations — all in one place.
          </p>

          <div className="space-y-3">
            {["Exclusive buyer deals & offers", "Order tracking & easy returns", "Personalised product feed"].map((pt) => (
              <div key={pt} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#F5B700]/20 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#F5B700]" />
                </div>
                <span className="text-blue-100 text-sm">{pt}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} Dejoiy Marketplace
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          <div className="flex lg:hidden justify-between items-center mb-4">
            <Link href="/">
              <img src={dejoiyLogo} alt="Dejoiy" className="h-8 object-contain" />
            </Link>
          </div>

          <div>
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Marketplace
            </Link>
            <h1 className="text-2xl font-bold font-poppins">Customer Account</h1>
            <p className="text-muted-foreground mt-1">
              {tab === "signin" ? "Sign in to your Dejoiy account" : "Create your free Dejoiy account"}
            </p>
          </div>

          {/* Tab toggle */}
          <div className="flex bg-muted/50 rounded-xl p-1 gap-1">
            {(["signin", "signup"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                  tab === t ? "bg-white shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "signin" ? "Sign In" : "Create Account"}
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
            {tab === "signup" && (
              <div className="space-y-1.5">
                <Label>Full Name</Label>
                <Input
                  placeholder="Arjun Kumar"
                  value={form.name}
                  onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>
            )}
            <div className="space-y-1.5">
              <Label>Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="pl-9"
                  value={form.email}
                  onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Password</Label>
                {tab === "signin" && (
                  <button type="button" className="text-xs text-primary hover:underline">Forgot password?</button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-9 pr-10"
                  value={form.password}
                  onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {tab === "signup" && (
              <p className="text-xs text-muted-foreground">
                By creating an account you agree to Dejoiy's{" "}
                <Link href="/help" className="text-primary hover:underline">Terms of Service</Link> and{" "}
                <Link href="/help" className="text-primary hover:underline">Privacy Policy</Link>.
              </p>
            )}

            <Button
              type="submit"
              className="w-full bg-primary text-white h-12 rounded-xl font-semibold text-base"
              disabled={loading}
            >
              {loading ? "Please wait..." : tab === "signin" ? "Sign In" : "Create Account"}
            </Button>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <Button type="button" variant="outline" className="w-full h-12 rounded-xl gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>
          </motion.form>

          {/* Seller portal link */}
          <div className="text-center pt-4 border-t border-border/50">
            <p className="text-sm text-muted-foreground">
              Are you a seller?{" "}
              <Link href="/seller-login" className="text-primary font-semibold hover:underline">
                Access Seller Portal →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
