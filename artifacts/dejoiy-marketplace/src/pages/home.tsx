import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShoppingBag, Zap, BookOpen, Users } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts } from "@workspace/api-client-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EcosystemSection />
        <ProductSections />
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}

function EcosystemSection() {
  const cards = [
    {
      title: "Marketplace",
      description: "Millions of products, verified sellers",
      icon: ShoppingBag,
      href: "/marketplace",
      color: "from-blue-500/20 to-blue-600/20",
      iconColor: "text-blue-500"
    },
    {
      title: "Express Delivery",
      description: "Same-day and next-day delivery",
      icon: Zap,
      href: "/express",
      color: "from-accent/20 to-accent/10",
      iconColor: "text-accent"
    },
    {
      title: "Dejoiy Library",
      description: "Buy and read ebooks online",
      icon: BookOpen,
      href: "/library",
      color: "from-purple-500/20 to-purple-600/20",
      iconColor: "text-purple-500"
    },
    {
      title: "Services",
      description: "Hire freelancers and professionals",
      icon: Users,
      href: "/services",
      color: "from-secondary/20 to-secondary/10",
      iconColor: "text-secondary"
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">The Dejoiy Ecosystem</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Everything you need, powered by Joy. Explore our diverse platforms designed to make your life easier.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <Link key={i} href={card.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col items-center text-center"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                  <card.icon className={`w-8 h-8 ${card.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold font-poppins mb-2 relative z-10 group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="text-muted-foreground relative z-10">{card.description}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductSections() {
  const { data: trending } = useListProducts({ section: "trending", limit: 4 });
  const { data: newArrivals } = useListProducts({ section: "new_arrivals", limit: 4 });

  // Use mock products if API is empty or loading
  const mockProducts = [
    { id: 1, name: "Premium Wireless Headphones", price: 14999, originalPrice: 19999, imageUrl: "/src/assets/product-1.png", category: "electronics", sellerId: 1, sellerName: "AudioTech", sellerRating: 4.8, deliveryType: "one_day", inStock: true, rating: 4.5, reviewCount: 128, isDigital: false, createdAt: new Date().toISOString() },
    { id: 2, name: "Smart Fitness Watch", price: 8999, imageUrl: "/src/assets/product-2.png", category: "electronics", sellerId: 2, sellerName: "GadgetWorld", sellerRating: 4.6, deliveryType: "same_day", inStock: true, rating: 4.7, reviewCount: 342, isDigital: false, createdAt: new Date().toISOString() },
    { id: 3, name: "Pro Running Shoes", price: 5499, originalPrice: 6999, imageUrl: "/src/assets/product-3.png", category: "fashion", sellerId: 3, sellerName: "SportsHub", sellerRating: 4.9, deliveryType: "standard", inStock: true, rating: 4.8, reviewCount: 89, isDigital: false, createdAt: new Date().toISOString() },
    { id: 4, name: "Espresso Coffee Maker", price: 12499, imageUrl: "/src/assets/product-4.png", category: "home", sellerId: 4, sellerName: "HomeEssentials", sellerRating: 4.7, deliveryType: "standard", inStock: true, rating: 4.6, reviewCount: 215, isDigital: false, createdAt: new Date().toISOString() },
  ] as any[];

  const displayTrending = trending?.products?.length ? trending.products : mockProducts;
  const displayNew = newArrivals?.products?.length ? newArrivals.products : mockProducts;

  return (
    <div className="bg-slate-50 py-20 space-y-20">
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold font-poppins">Trending Today</h2>
          <Link href="/marketplace?section=trending" className="text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayTrending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold font-poppins">New Arrivals</h2>
          <Link href="/marketplace?section=new_arrivals" className="text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayNew.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}