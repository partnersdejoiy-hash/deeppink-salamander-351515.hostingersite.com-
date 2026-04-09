import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Package, RefreshCcw, CreditCard, Store, Truck, UserCircle } from "lucide-react";

export default function HelpCenter() {
  const [search, setSearch] = useState("");

  const categories = [
    { title: "Orders", icon: Package, desc: "Track, edit or cancel orders" },
    { title: "Returns & Refunds", icon: RefreshCcw, desc: "Return items or check refund status" },
    { title: "Payments", icon: CreditCard, desc: "Payment methods, invoices and issues" },
    { title: "Seller Help", icon: Store, desc: "Selling on Dejoiy, payouts and policies" },
    { title: "Delivery", icon: Truck, desc: "Shipping speeds, tracking and issues" },
    { title: "Account", icon: UserCircle, desc: "Manage password, email and addresses" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-primary py-20 text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">Hello. What can we help you with?</h1>
          <div className="max-w-2xl mx-auto relative flex">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for answers..." 
              className="h-14 rounded-full pl-12 bg-white text-slate-900 border-none shadow-lg text-lg focus-visible:ring-accent"
            />
          </div>
        </section>

        <section className="py-16 container mx-auto px-4">
          <h2 className="text-2xl font-bold font-poppins mb-8 text-center">Browse Help Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {categories.map((cat) => (
              <div key={cat.title} className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-md hover:border-primary/20 transition-all cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <cat.icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{cat.title}</h3>
                <p className="text-muted-foreground">{cat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 bg-slate-50 text-center px-4">
          <h2 className="text-2xl font-bold font-poppins mb-4">Can't find what you're looking for?</h2>
          <p className="text-muted-foreground mb-8">Our support team is here to help 24/7.</p>
          <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">
            Contact Support
          </Button>
        </section>
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}