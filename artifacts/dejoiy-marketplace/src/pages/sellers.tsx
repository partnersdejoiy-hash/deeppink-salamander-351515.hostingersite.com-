import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { useListSellers } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, Store, Loader2, BadgeCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Sellers() {
  const [search, setSearch] = useState("");
  const { data: sellersData, isLoading } = useListSellers({ search });

  const mockSellers = [
    { id: 1, storeName: "AudioTech", ownerName: "Rahul", email: "contact@audiotech.in", rating: 4.8, isVerified: true, totalSales: 15420, categories: ["electronics"] },
    { id: 2, storeName: "GadgetWorld", ownerName: "Priya", email: "hello@gadgetworld.in", rating: 4.6, isVerified: true, totalSales: 8900, categories: ["electronics"] },
    { id: 3, storeName: "SportsHub", ownerName: "Amit", email: "info@sportshub.in", rating: 4.9, isVerified: true, totalSales: 21000, categories: ["sports", "fashion"] },
  ] as any[];

  const displaySellers = sellersData?.sellers?.length ? sellersData.sellers : mockSellers;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold font-poppins mb-4">Our Sellers</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover top-rated stores and brands on Dejoiy.</p>
          </div>

          <div className="max-w-2xl mx-auto mb-12 flex gap-2">
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for stores..." 
              className="h-12 rounded-full bg-white"
            />
            <Button size="icon" className="h-12 w-12 rounded-full shrink-0">
              <Search className="w-5 h-5" />
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displaySellers.map((seller) => (
                <div key={seller.id} className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-lg transition-all flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                      <Store className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg flex items-center gap-1">
                        {seller.storeName}
                        {seller.isVerified && <BadgeCheck className="w-4 h-4 text-secondary" />}
                      </h3>
                      <p className="text-sm text-muted-foreground">by {seller.ownerName}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mb-6">
                    {seller.categories?.map((cat: string) => (
                      <span key={cat} className="text-xs bg-muted px-2 py-1 rounded capitalize">
                        {cat}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm font-medium text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        {seller.rating}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{seller.totalSales.toLocaleString()}</span> sales
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full" asChild>
                      <Link href={`/marketplace?seller_id=${seller.id}`}>Visit Store</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}