import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { ProductCard } from "@/components/product/ProductCard";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("");

  const { data: categoriesData } = useListCategories();
  const { data: productsData, isLoading } = useListProducts({ search, category: category || undefined });

  // Use mock products if API is empty or loading
  const mockProducts = [
    { id: 1, name: "Premium Wireless Headphones", price: 14999, originalPrice: 19999, imageUrl: "/src/assets/product-1.png", category: "electronics", sellerId: 1, sellerName: "AudioTech", sellerRating: 4.8, deliveryType: "one_day", inStock: true, rating: 4.5, reviewCount: 128, isDigital: false, createdAt: new Date().toISOString() },
    { id: 2, name: "Smart Fitness Watch", price: 8999, imageUrl: "/src/assets/product-2.png", category: "electronics", sellerId: 2, sellerName: "GadgetWorld", sellerRating: 4.6, deliveryType: "same_day", inStock: true, rating: 4.7, reviewCount: 342, isDigital: false, createdAt: new Date().toISOString() },
    { id: 3, name: "Pro Running Shoes", price: 5499, originalPrice: 6999, imageUrl: "/src/assets/product-3.png", category: "fashion", sellerId: 3, sellerName: "SportsHub", sellerRating: 4.9, deliveryType: "standard", inStock: true, rating: 4.8, reviewCount: 89, isDigital: false, createdAt: new Date().toISOString() },
    { id: 4, name: "Espresso Coffee Maker", price: 12499, imageUrl: "/src/assets/product-4.png", category: "home", sellerId: 4, sellerName: "HomeEssentials", sellerRating: 4.7, deliveryType: "standard", inStock: true, rating: 4.6, reviewCount: 215, isDigital: false, createdAt: new Date().toISOString() },
    { id: 5, name: "Travel Backpack", price: 3499, imageUrl: "/src/assets/product-5.png", category: "fashion", sellerId: 5, sellerName: "TravelGear", sellerRating: 4.5, deliveryType: "standard", inStock: true, rating: 4.4, reviewCount: 110, isDigital: false, createdAt: new Date().toISOString() },
    { id: 6, name: "Aviator Sunglasses", price: 2999, imageUrl: "/src/assets/product-6.png", category: "fashion", sellerId: 6, sellerName: "StyleEyewear", sellerRating: 4.3, deliveryType: "same_day", inStock: true, rating: 4.2, reviewCount: 65, isDigital: false, createdAt: new Date().toISOString() },
  ] as any[];

  const displayProducts = productsData?.products?.length ? productsData.products : mockProducts;
  const categories = categoriesData?.categories || [
    { id: 1, name: "All", slug: "" },
    { id: 2, name: "Electronics", slug: "electronics" },
    { id: 3, name: "Fashion", slug: "fashion" },
    { id: 4, name: "Home & Garden", slug: "home" },
    { id: 5, name: "Sports", slug: "sports" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-2">Marketplace</h1>
              <p className="text-muted-foreground">Discover millions of products from verified sellers.</p>
            </div>
            
            <div className="w-full md:w-auto flex gap-3">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..." 
                  className="pl-9 h-12 rounded-full border-border/50 bg-white shadow-sm focus-visible:ring-primary/20"
                />
              </div>
              <Button size="icon" variant="outline" className="h-12 w-12 rounded-full bg-white">
                <SlidersHorizontal className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar">
            {categories.map((cat: any) => (
              <Button
                key={cat.slug || 'all'}
                variant={category === cat.slug ? "default" : "outline"}
                className={`rounded-full whitespace-nowrap ${category === cat.slug ? 'bg-primary text-white' : 'bg-white hover:bg-slate-50'}`}
                onClick={() => setCategory(cat.slug)}
              >
                {cat.name}
              </Button>
            ))}
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {displayProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
          
          {!isLoading && displayProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-border/50">
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}