import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Menu, Store, User, ChevronDown, X, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";
import dejoiyLogo from "@assets/537123ce-3c77-4a15-9f68-2d146f759971_1775756561579.png";
import dejoiyIcon from "@assets/ChatGPT_Image_Apr_4,_2026,_05_43_38_PM_1775756561578.png";

export function Navbar() {
  const [location] = useLocation();
  const [accountOpen, setAccountOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const navLinks = [
    { href: "/marketplace", label: "Marketplace" },
    { href: "/library", label: "Library" },
    { href: "/express", label: "Express" },
    { href: "/services", label: "Services" },
    { href: "/become-seller", label: "Become a Seller" },
    { href: "/help", label: "Help Center" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">

        {/* Mobile Menu & Logo */}
        <div className="flex items-center gap-3 lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="shrink-0">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-lg font-medium transition-colors hover:text-primary ${
                      location === link.href ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border space-y-2">
                  <Link href="/login">
                    <Button variant="outline" className="w-full gap-2"><User className="w-4 h-4" /> Customer Login</Button>
                  </Link>
                  <Link href="/seller-login">
                    <Button className="w-full bg-primary text-white gap-2"><Store className="w-4 h-4" /> Seller Portal</Button>
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2">
            <img src={dejoiyIcon} alt="D" className="h-9 w-9 object-contain" />
            <span className="font-poppins font-bold text-xl text-primary tracking-tight">DEJOIY</span>
          </Link>
        </div>

        {/* Desktop Logo — bigger */}
        <Link href="/" className="hidden lg:flex items-center gap-2 shrink-0">
          <img src={dejoiyLogo} alt="Dejoiy" className="h-11 object-contain" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium overflow-x-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap transition-colors hover:text-primary ${
                location === link.href ? "text-primary font-semibold" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-xs hidden md:flex items-center relative">
          <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products, services..."
            className="w-full pl-9 bg-muted/50 border-none rounded-full h-9 focus-visible:ring-1 focus-visible:ring-primary text-sm"
          />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full border border-white" />
          </Button>

          {/* Account dropdown */}
          <div className="relative hidden lg:block" ref={dropdownRef}>
            <button
              onClick={() => setAccountOpen(!accountOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 transition-colors"
            >
              <User className="w-4 h-4" />
              Account
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${accountOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {accountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-white border border-border/50 shadow-xl shadow-black/10 overflow-hidden z-50"
                >
                  {/* Customer section */}
                  <div className="p-2">
                    <p className="text-[10px] font-semibold text-muted-foreground px-3 py-1 uppercase tracking-widest">Customer</p>
                    <Link href="/login" onClick={() => setAccountOpen(false)}>
                      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/50 cursor-pointer group transition-colors">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                          <User className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold group-hover:text-primary transition-colors">My Account</p>
                          <p className="text-xs text-muted-foreground">Orders, wishlist & profile</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/track-order" onClick={() => setAccountOpen(false)}>
                      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted/50 cursor-pointer group transition-colors">
                        <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                          <Package className="w-4 h-4 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold group-hover:text-primary transition-colors">Track My Order</p>
                          <p className="text-xs text-muted-foreground">Live order status & tracking</p>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="border-t border-border/40 p-2">
                    <p className="text-[10px] font-semibold text-muted-foreground px-3 py-1 uppercase tracking-widest">Seller</p>
                    <Link href="/seller-login" onClick={() => setAccountOpen(false)}>
                      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#0B2D5B]/5 cursor-pointer group transition-colors">
                        <div className="w-8 h-8 rounded-full bg-[#0B2D5B]/10 flex items-center justify-center">
                          <Store className="w-4 h-4 text-[#0B2D5B]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold group-hover:text-primary transition-colors">Seller Portal</p>
                          <p className="text-xs text-muted-foreground">Dashboard & store management</p>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="border-t border-border/40 p-3 flex gap-2">
                    <Link href="/login" className="flex-1" onClick={() => setAccountOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full rounded-lg text-xs">Sign In</Button>
                    </Link>
                    <Link href="/seller-login" className="flex-1" onClick={() => setAccountOpen(false)}>
                      <Button size="sm" className="w-full rounded-lg text-xs bg-primary text-white">Seller Login</Button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile: direct buttons */}
          <div className="flex lg:hidden gap-1">
            <Link href="/login">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/seller-login">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Store className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
