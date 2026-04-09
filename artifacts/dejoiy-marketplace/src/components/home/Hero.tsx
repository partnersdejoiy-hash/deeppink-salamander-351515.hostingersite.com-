import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

function JoiBallMascot() {
  return (
    <motion.div
      animate={{ y: [0, -20, 0], rotate: [0, 3, -3, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative flex items-center justify-center"
    >
      {/* Outer glow ring */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 rounded-full bg-[#00CFFF]/20 blur-2xl"
      />
      {/* Shadow */}
      <motion.div
        animate={{ scaleX: [1, 0.85, 1], opacity: [0.5, 0.25, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-30px] w-44 h-8 rounded-full bg-black/30 blur-xl"
      />

      {/* Ball body */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="relative w-56 h-56 lg:w-72 lg:h-72"
      >
        {/* Main sphere */}
        <div
          className="w-full h-full rounded-full relative overflow-hidden"
          style={{
            background: "radial-gradient(circle at 35% 30%, #4de8ff 0%, #00CFFF 30%, #0B2D5B 75%, #071a36 100%)",
            boxShadow: "0 20px 60px rgba(0,207,255,0.4), inset -15px -15px 40px rgba(0,0,0,0.4), inset 8px 8px 30px rgba(255,255,255,0.25)",
          }}
        >
          {/* Shine highlight */}
          <div
            className="absolute top-[12%] left-[18%] w-[35%] h-[22%] rounded-full opacity-80"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)" }}
          />
          <div
            className="absolute top-[20%] left-[20%] w-[18%] h-[12%] rounded-full opacity-50"
            style={{ background: "rgba(255,255,255,0.6)" }}
          />
        </div>

        {/* Eyes */}
        <div className="absolute top-[35%] left-0 right-0 flex justify-center gap-8">
          {/* Left eye */}
          <motion.div
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2 }}
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center shadow-inner"
          >
            <div className="w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-[#0B2D5B] relative">
              <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          </motion.div>
          {/* Right eye */}
          <motion.div
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, delay: 0.05 }}
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white flex items-center justify-center shadow-inner"
          >
            <div className="w-4 h-4 lg:w-5 lg:h-5 rounded-full bg-[#0B2D5B] relative">
              <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          </motion.div>
        </div>

        {/* Smile */}
        <div
          className="absolute bottom-[28%] left-1/2 -translate-x-1/2 w-16 lg:w-20 h-8 lg:h-10"
          style={{
            borderBottom: "4px solid white",
            borderLeft: "4px solid white",
            borderRight: "4px solid white",
            borderRadius: "0 0 50px 50px",
            borderTop: "none",
          }}
        />

        {/* Cheek blushes */}
        <div className="absolute top-[50%] left-[12%] w-8 h-4 rounded-full bg-pink-400/30 blur-sm" />
        <div className="absolute top-[50%] right-[12%] w-8 h-4 rounded-full bg-pink-400/30 blur-sm" />

        {/* Sparkle stars */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-[5%] right-[5%] text-accent text-xl"
        >
          ✦
        </motion.div>
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.4, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] left-[5%] text-accent text-sm"
        >
          ✦
        </motion.div>
      </motion.div>

      {/* Joi label */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-55px] left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-1.5 rounded-full shadow-xl"
      >
        <span className="text-sm font-bold text-white tracking-wider">Joi ✨</span>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#0B2D5B] text-white min-h-[600px] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B2D5B] via-[#0F172A] to-[#0B2D5B]" />

      {/* Particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-white rounded-full animate-pulse" />
        <div className="absolute top-[30%] left-[70%] w-1.5 h-1.5 bg-accent rounded-full animate-pulse delay-75" />
        <div className="absolute top-[60%] left-[10%] w-2 h-2 bg-secondary rounded-full animate-pulse delay-150" />
        <div className="absolute top-[80%] left-[80%] w-3 h-3 bg-white rounded-full animate-pulse delay-300" />
        <div className="absolute top-[40%] left-[40%] w-1 h-1 bg-accent rounded-full animate-pulse delay-500" />
        <div className="absolute top-[20%] left-[55%] w-1.5 h-1.5 bg-secondary rounded-full animate-pulse delay-200" />
        <div className="absolute top-[70%] left-[30%] w-1 h-1 bg-white rounded-full animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 text-center lg:text-left"
        >
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-extrabold font-poppins tracking-tight leading-tight">
              India's Marketplace <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">
                Powered by Joy
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 font-medium">You + Joy = Dejoiy</p>
            <p className="text-lg text-blue-200/80 max-w-xl mx-auto lg:mx-0">
              Discover millions of products, hire top professionals, and get express delivery on your favorite items.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-[#0B2D5B] font-semibold text-lg h-14 px-8 w-full sm:w-auto rounded-full">
              <Link href="/marketplace">Shop Marketplace</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-semibold text-lg h-14 px-8 w-full sm:w-auto rounded-full bg-transparent">
              <Link href="/become-seller">Sell on Dejoiy</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end items-center h-[420px] lg:h-auto"
        >
          <JoiBallMascot />

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-[12%] left-[0%] lg:left-[2%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">🚀 Fast Delivery</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute top-[55%] right-[0%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">💎 Verified Sellers</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-[5%] left-[10%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">⭐ Top Rated Stores</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
