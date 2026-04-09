import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts } from "@workspace/api-client-react";
import { Zap, MapPin, Truck, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Express() {
  const { data: productsData } = useListProducts({ section: "bestsellers" }); // Ideally filter by deliveryType

  const mockProducts = [
    { id: 1, name: "Premium Wireless Headphones", price: 14999, originalPrice: 19999, imageUrl: "/src/assets/product-1.png", category: "electronics", sellerId: 1, sellerName: "AudioTech", sellerRating: 4.8, deliveryType: "one_day", inStock: true, rating: 4.5, reviewCount: 128, isDigital: false, createdAt: new Date().toISOString() },
    { id: 2, name: "Smart Fitness Watch", price: 8999, imageUrl: "/src/assets/product-2.png", category: "electronics", sellerId: 2, sellerName: "GadgetWorld", sellerRating: 4.6, deliveryType: "same_day", inStock: true, rating: 4.7, reviewCount: 342, isDigital: false, createdAt: new Date().toISOString() },
    { id: 6, name: "Aviator Sunglasses", price: 2999, imageUrl: "/src/assets/product-6.png", category: "fashion", sellerId: 6, sellerName: "StyleEyewear", sellerRating: 4.3, deliveryType: "same_day", inStock: true, rating: 4.2, reviewCount: 65, isDigital: false, createdAt: new Date().toISOString() },
  ] as any[];

  const displayProducts = productsData?.products?.filter(p => p.deliveryType === "same_day" || p.deliveryType === "one_day") || mockProducts;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#0F172A] text-white py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent"></div>
          <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold mb-6 border border-accent/20">
                <Zap className="w-4 h-4" /> Dejoiy Express
              </div>
              <h1 className="text-4xl md:text-6xl font-bold font-poppins mb-4">
                Need it now? <br />Get it today.
              </h1>
              <p className="text-xl text-slate-300 mb-8 max-w-lg">
                Same-day and 1-day delivery on thousands of items. Because joy shouldn't have to wait.
              </p>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full flex gap-2 max-w-md">
                <div className="flex-1 flex items-center px-4 gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  <Input placeholder="Enter your pincode..." className="border-none bg-transparent text-white placeholder:text-slate-400 focus-visible:ring-0 shadow-none" />
                </div>
                <Button className="rounded-full bg-accent text-[#0F172A] hover:bg-accent/90 font-semibold px-6">Check</Button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
                  <Truck className="w-10 h-10 text-accent mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-1">Same-Day</h3>
                  <p className="text-sm text-slate-400">Order by 12 PM</p>
                </div>
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center translate-y-8">
                  <Clock className="w-10 h-10 text-secondary mx-auto mb-3" />
                  <h3 className="font-bold text-lg mb-1">1-Day Delivery</h3>
                  <p className="text-sm text-slate-400">Next day guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-16 container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-poppins text-foreground">Available for Express Delivery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {displayProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}