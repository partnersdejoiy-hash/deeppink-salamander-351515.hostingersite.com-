import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { useListProducts } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, BookOpen, Star, Download, Loader2 } from "lucide-react";

export default function Library() {
  const [search, setSearch] = useState("");
  const { data: productsData, isLoading } = useListProducts({ search }); // Would ideally filter by isDigital or category

  // Mock digital products
  const mockDigitalProducts = [
    { id: 101, name: "The Complete Guide to Joyful Living", author: "Dr. A. Sharma", price: 499, imageUrl: "/src/assets/product-1.png", rating: 4.9, reviewCount: 1205, format: "PDF / EPUB" },
    { id: 102, name: "Mastering React & TypeScript", author: "Tech Press", price: 999, imageUrl: "/src/assets/product-2.png", rating: 4.8, reviewCount: 450, format: "Interactive Web" },
    { id: 103, name: "Future of E-commerce 2030", author: "Business Insights", price: 299, imageUrl: "/src/assets/product-3.png", rating: 4.6, reviewCount: 320, format: "Audiobook" },
    { id: 104, name: "Minimalist Design Principles", author: "Studio Arts", price: 799, imageUrl: "/src/assets/product-4.png", rating: 4.7, reviewCount: 890, format: "PDF" },
  ];

  const displayProducts = productsData?.products?.filter(p => p.isDigital) || mockDigitalProducts;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-white rounded-3xl p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            <div className="relative z-10 max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-4">Dejoiy Digital Library</h1>
              <p className="text-blue-100 text-lg mb-8">Access thousands of ebooks, audiobooks, and digital courses instantly. Buy once, read anywhere.</p>
              
              <div className="flex gap-2 max-w-md">
                <Input 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search books, courses, authors..." 
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60 h-12 rounded-full focus-visible:ring-accent"
                />
                <Button className="bg-accent text-primary hover:bg-accent/90 h-12 px-6 rounded-full font-semibold">
                  Search
                </Button>
              </div>
            </div>
            <div className="relative z-10 hidden md:block">
              <BookOpen className="w-48 h-48 text-white/20" />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold font-poppins mb-6">Featured E-Books</h2>
            
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayProducts.map((book: any) => (
                  <div key={book.id} className="bg-white border border-border/50 rounded-2xl overflow-hidden hover:shadow-xl transition-all group flex flex-col">
                    <div className="aspect-[3/4] bg-slate-100 relative overflow-hidden">
                      <img src={book.imageUrl} alt={book.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs font-medium px-2 py-1 rounded">
                        {book.format || "Digital"}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">{book.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{book.author || book.sellerName}</p>
                      
                      <div className="flex items-center gap-1 text-sm font-medium text-yellow-500 mb-4">
                        <Star className="w-4 h-4 fill-current" />
                        {book.rating} <span className="text-muted-foreground font-normal">({book.reviewCount})</span>
                      </div>
                      
                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
                        <span className="font-bold text-lg text-primary">₹{book.price.toLocaleString()}</span>
                        <Button size="sm" className="rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white">
                          <Download className="w-4 h-4 mr-2" /> Buy
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}