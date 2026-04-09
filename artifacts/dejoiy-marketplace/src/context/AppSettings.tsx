import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type ColorTheme = "royal-blue" | "deep-purple" | "forest-green" | "crimson" | "teal" | "custom";
export type AppTheme = "light" | "dark";
export type Language = "en" | "hi" | "ta" | "bn" | "te";
export type Currency = "INR" | "USD" | "GBP" | "AED" | "EUR";

export const PRESET_COLORS: Record<ColorTheme, { hsl: string; hex: string; label: string }> = {
  "royal-blue":    { hsl: "214 77% 20%",  hex: "#0B2D5B", label: "Royal Blue" },
  "deep-purple":   { hsl: "270 60% 30%",  hex: "#3B1F6B", label: "Deep Purple" },
  "forest-green":  { hsl: "142 60% 22%",  hex: "#0D5C2C", label: "Forest Green" },
  "crimson":       { hsl: "0 72% 35%",    hex: "#991B1B", label: "Crimson" },
  "teal":          { hsl: "180 60% 25%",  hex: "#0D5F5F", label: "Teal" },
  "custom":        { hsl: "214 77% 20%",  hex: "#0B2D5B", label: "Custom" },
};

export const LANGUAGES: Record<Language, string> = {
  en: "English",
  hi: "हिन्दी",
  ta: "தமிழ்",
  bn: "বাংলা",
  te: "తెలుగు",
};

export const CURRENCIES: Record<Currency, { symbol: string; label: string }> = {
  INR: { symbol: "₹", label: "Indian Rupee (₹)" },
  USD: { symbol: "$", label: "US Dollar ($)" },
  GBP: { symbol: "£", label: "British Pound (£)" },
  AED: { symbol: "د.إ", label: "UAE Dirham" },
  EUR: { symbol: "€", label: "Euro (€)" },
};

interface AppSettingsCtx {
  theme: AppTheme;
  setTheme: (t: AppTheme) => void;
  colorTheme: ColorTheme;
  customHex: string;
  setColorTheme: (c: ColorTheme, hex?: string) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  currencySymbol: string;
}

const AppSettings = createContext<AppSettingsCtx>({} as AppSettingsCtx);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AppTheme>("light");
  const [colorTheme, setColorThemeState] = useState<ColorTheme>("royal-blue");
  const [customHex, setCustomHex] = useState("#0B2D5B");
  const [language, setLanguage] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("INR");

  // Apply dark/light class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Apply primary color CSS variable
  useEffect(() => {
    const color = colorTheme === "custom"
      ? hexToHsl(customHex)
      : PRESET_COLORS[colorTheme].hsl;
    document.documentElement.style.setProperty("--primary", color);
  }, [colorTheme, customHex]);

  const setTheme = (t: AppTheme) => setThemeState(t);

  const setColorTheme = (c: ColorTheme, hex?: string) => {
    setColorThemeState(c);
    if (c === "custom" && hex) setCustomHex(hex);
  };

  const currencySymbol = CURRENCIES[currency].symbol;

  return (
    <AppSettings.Provider value={{
      theme, setTheme,
      colorTheme, customHex, setColorTheme,
      language, setLanguage,
      currency, setCurrency,
      currencySymbol,
    }}>
      {children}
    </AppSettings.Provider>
  );
}

export function useAppSettings() {
  return useContext(AppSettings);
}

// Convert hex to HSL string for CSS variable
function hexToHsl(hex: string): string {
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    r = parseInt(hex.slice(1, 3), 16);
    g = parseInt(hex.slice(3, 5), 16);
    b = parseInt(hex.slice(5, 7), 16);
  }
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}
