import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, Sun, Moon, X, Check, Globe, DollarSign } from "lucide-react";
import {
  useAppSettings,
  PRESET_COLORS,
  LANGUAGES,
  CURRENCIES,
  type ColorTheme,
  type Language,
  type Currency,
} from "@/context/AppSettings";

export function SettingsPanel() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const {
    theme, setTheme,
    colorTheme, customHex, setColorTheme,
    language, setLanguage,
    currency, setCurrency,
  } = useAppSettings();

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  return (
    <div className="fixed bottom-24 right-6 z-50" ref={ref}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            className="mb-3 w-72 bg-white dark:bg-slate-900 rounded-2xl border border-border/50 shadow-2xl shadow-black/15 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-white" />
                <span className="text-white font-semibold text-sm">Display Settings</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-5">
              {/* Theme Toggle */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Theme</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTheme("light")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                      theme === "light"
                        ? "bg-primary/10 border-primary text-primary"
                        : "border-border/50 text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    Light
                  </button>
                  <button
                    onClick={() => setTheme("dark")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                      theme === "dark"
                        ? "bg-primary/10 border-primary text-primary"
                        : "border-border/50 text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    Dark
                  </button>
                </div>
              </div>

              {/* Color Theme */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Brand Color</p>
                <div className="grid grid-cols-5 gap-2 mb-2">
                  {(Object.keys(PRESET_COLORS) as ColorTheme[])
                    .filter(k => k !== "custom")
                    .map((key) => (
                      <button
                        key={key}
                        title={PRESET_COLORS[key].label}
                        onClick={() => setColorTheme(key)}
                        className="relative w-full aspect-square rounded-xl border-2 transition-all hover:scale-110"
                        style={{
                          backgroundColor: PRESET_COLORS[key].hex,
                          borderColor: colorTheme === key ? "#F5B700" : "transparent",
                        }}
                      >
                        {colorTheme === key && (
                          <Check className="w-3 h-3 text-white absolute inset-0 m-auto" />
                        )}
                      </button>
                    ))}
                </div>

                {/* Custom Color */}
                <div className="flex items-center gap-2 mt-2">
                  <label className="relative w-10 h-10 rounded-xl border-2 border-dashed border-border/50 overflow-hidden cursor-pointer hover:border-primary/40 transition-colors flex-shrink-0"
                    style={{ backgroundColor: colorTheme === "custom" ? customHex : "#e5e7eb" }}
                  >
                    <input
                      type="color"
                      value={customHex}
                      onChange={(e) => setColorTheme("custom", e.target.value)}
                      className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                    />
                    {colorTheme === "custom" && (
                      <Check className="w-3 h-3 text-white absolute inset-0 m-auto" />
                    )}
                  </label>
                  <div>
                    <p className="text-xs font-medium">Custom Color</p>
                    <p className="text-[10px] text-muted-foreground">Click the swatch to pick</p>
                  </div>
                </div>
              </div>

              {/* Language */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> Language
                </p>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full h-9 rounded-lg border border-input px-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {(Object.keys(LANGUAGES) as Language[]).map((lang) => (
                    <option key={lang} value={lang}>{LANGUAGES[lang]}</option>
                  ))}
                </select>
              </div>

              {/* Currency */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5" /> Currency
                </p>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="w-full h-9 rounded-lg border border-input px-3 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {(Object.keys(CURRENCIES) as Currency[]).map((cur) => (
                    <option key={cur} value={cur}>{CURRENCIES[cur].label}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gear Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        animate={{ rotate: open ? 90 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", damping: 16 }}
        className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 border border-border/50 shadow-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
      >
        <Settings className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
