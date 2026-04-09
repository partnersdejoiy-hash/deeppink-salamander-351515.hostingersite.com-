import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { useListServices } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Star, Loader2 } from "lucide-react";
import { useState } from "react";

export default function Services() {
  const [search, setSearch] = useState("");
  const { data: servicesData, isLoading } = useListServices({ search });

  const mockServices = [
    { id: 1, title: "Professional Web Development", sellerName: "TechPro", sellerRating: 4.9, price: 15000, priceType: "project", category: "digital" },
    { id: 2, title: "SEO Consulting & Optimization", sellerName: "GrowthHacks", sellerRating: 4.7, price: 2000, priceType: "hourly", category: "consulting" },
    { id: 3, title: "Graphic Design & Branding", sellerName: "CreativeMinds", sellerRating: 4.8, price: 5000, priceType: "project", category: "freelance" },
  ] as any[];

  const displayServices = servicesData?.services?.length ? servicesData.services : mockServices;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-bold font-poppins mb-4">Services Marketplace</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">Hire top freelancers, consultants, and agencies for your next project.</p>
          </div>

          <div className="max-w-2xl mx-auto mb-12 flex gap-2">
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for services..." 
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
              {displayServices.map((service) => (
                <div key={service.id} className="bg-card border border-border/50 rounded-2xl p-6 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                      {service.category.toUpperCase()}
                    </span>
                    <div className="flex items-center gap-1 text-sm font-medium text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      {service.sellerRating}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">by {service.sellerName}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <p className="text-xs text-muted-foreground">Starting at</p>
                      <p className="font-bold text-lg">₹{service.price.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/{service.priceType}</span></p>
                    </div>
                    <Button variant="outline" className="rounded-full">View Details</Button>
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