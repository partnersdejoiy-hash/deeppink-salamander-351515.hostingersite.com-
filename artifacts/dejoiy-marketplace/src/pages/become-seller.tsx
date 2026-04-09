import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateSeller } from "@workspace/api-client-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { Loader2, CheckCircle2, TrendingUp, Users, Percent } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BecomeSeller() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createSeller = useCreateSeller();
  
  const [formData, setFormData] = useState({
    storeName: "",
    ownerName: "",
    email: "",
    category: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createSeller.mutate({
      data: {
        storeName: formData.storeName,
        ownerName: formData.ownerName,
        email: formData.email,
        categories: formData.category ? [formData.category] : []
      }
    }, {
      onSuccess: (seller) => {
        toast({
          title: "Store Created!",
          description: "Welcome to Dejoiy Marketplace.",
        });
        setLocation(`/seller-dashboard?id=${seller.id}`);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Could not create store. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
              Sell on Dejoiy
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-poppins leading-tight">
              Reach millions of customers. <br />
              <span className="text-primary">Grow your business.</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Join India's fastest growing premium marketplace. Setup is easy, and our fees are the lowest in the industry.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                  <Percent className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">10% Commission</h3>
                  <p className="text-sm text-muted-foreground">Keep more of what you earn with our low flat fee.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">2M+ Buyers</h3>
                  <p className="text-sm text-muted-foreground">Instant access to a massive active customer base.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Marketing Tools</h3>
                  <p className="text-sm text-muted-foreground">Built-in tools to boost your visibility and sales.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Easy Setup</h3>
                  <p className="text-sm text-muted-foreground">Start selling in less than 5 minutes. No hassle.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border rounded-3xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-2xl font-bold font-poppins mb-6">Create your store</h2>
            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              <div className="space-y-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input 
                  id="storeName" 
                  required 
                  value={formData.storeName}
                  onChange={e => setFormData({...formData, storeName: e.target.value})}
                  placeholder="e.g. Acme Electronics" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input 
                  id="ownerName" 
                  required 
                  value={formData.ownerName}
                  onChange={e => setFormData({...formData, ownerName: e.target.value})}
                  placeholder="e.g. John Doe" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Business Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="john@acme.com" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Primary Category</Label>
                <Input 
                  id="category" 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  placeholder="e.g. Electronics, Fashion" 
                />
              </div>
              
              <Button type="submit" className="w-full h-12 text-lg rounded-full mt-6" disabled={createSeller.isPending}>
                {createSeller.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                Start Selling Now
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                By registering, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}