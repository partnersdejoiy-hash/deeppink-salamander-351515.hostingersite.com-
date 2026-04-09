import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import joiMascot from "@assets/Screenshot_2026-04-09_120239_1775756594060.png";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#0B2D5B] text-white min-h-[600px] flex items-center">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B2D5B] via-[#0F172A] to-[#0B2D5B]" />
      
      {/* Particle Effect - Simple CSS solution */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-white rounded-full animate-pulse" />
        <div className="absolute top-[30%] left-[70%] w-1.5 h-1.5 bg-accent rounded-full animate-pulse delay-75" />
        <div className="absolute top-[60%] left-[10%] w-2 h-2 bg-secondary rounded-full animate-pulse delay-150" />
        <div className="absolute top-[80%] left-[80%] w-3 h-3 bg-white rounded-full animate-pulse delay-300" />
        <div className="absolute top-[40%] left-[40%] w-1 h-1 bg-accent rounded-full animate-pulse delay-500" />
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
            <p className="text-xl lg:text-2xl text-blue-100 font-medium">
              You + Joy = Dejoiy
            </p>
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

        <div className="relative flex justify-center lg:justify-end h-[400px] lg:h-auto items-center">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10 w-[300px] lg:w-[450px]"
          >
            <img src={joiMascot} alt="Joi Mascot" className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,207,255,0.3)]" />
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute top-[20%] right-[70%] lg:right-[80%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">🚀 Fast Delivery</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute top-[60%] left-[70%] lg:left-[80%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">💎 Verified Sellers</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-[10%] right-[30%] bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-xl"
          >
            <span className="text-sm font-semibold text-white">⭐ Top Rated Stores</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}