import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";
import { LayoutDashboard, Package, Users, Settings, Plus, Upload, Search, Edit, Trash2, ShoppingCart } from "lucide-react";
import { useListProducts, useCreateProduct } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

export default function ProductsDashboard() {
  const sellerId = 1; 
  const { data: productsData, refetch } = useListProducts({ seller_id: sellerId });
  const createProduct = useCreateProduct();
  const { toast } = useToast();
  
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    deliveryType: "standard",
    imageUrl: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProduct.mutate({
      data: {
        name: formData.name,
        price: Number(formData.price),
        category: formData.category,
        deliveryType: formData.deliveryType as any,
        sellerId: sellerId,
        imageUrl: formData.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200&h=200",
        inStock: true
      }
    }, {
      onSuccess: () => {
        toast({ title: "Product created successfully" });
        setIsOpen(false);
        refetch();
        setFormData({ name: "", price: "", category: "", deliveryType: "standard", imageUrl: "" });
      }
    });
  };

  const navItems = [
    { label: "Overview", href: "/seller-dashboard", icon: LayoutDashboard },
    { label: "Products", href: "/seller-dashboard/products", icon: Package },
    { label: "Orders", href: "/seller-dashboard/orders", icon: ShoppingCart },
    { label: "Staff & Roles", href: "/seller-dashboard/staff", icon: Users },
    { label: "Settings", href: "/seller-dashboard/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-border/50 hidden md:flex flex-col py-6">
          <div className="px-6 mb-8">
            <h2 className="font-bold text-lg">Seller Portal</h2>
          </div>
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  item.href === "/seller-dashboard/products" 
                    ? "bg-primary/10 text-primary" 
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h1 className="text-2xl font-bold font-poppins">Products</h1>
              
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="rounded-full gap-2">
                    <Plus className="w-4 h-4" /> Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                  </DialogHeader>
                  <Tabs defaultValue="single">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="single">Single Product</TabsTrigger>
                      <TabsTrigger value="bulk">Bulk Upload</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="single">
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                          <Label>Product Name</Label>
                          <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Price (₹)</Label>
                            <Input type="number" required min="0" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                          </div>
                          <div className="space-y-2">
                            <Label>Category</Label>
                            <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v})}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="electronics">Electronics</SelectItem>
                                <SelectItem value="fashion">Fashion</SelectItem>
                                <SelectItem value="home">Home & Garden</SelectItem>
                                <SelectItem value="digital">Digital Media</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Delivery Type</Label>
                          <Select value={formData.deliveryType} onValueChange={v => setFormData({...formData, deliveryType: v})}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="standard">Standard (3-5 days)</SelectItem>
                              <SelectItem value="one_day">1-Day Express</SelectItem>
                              <SelectItem value="same_day">Same Day</SelectItem>
                              <SelectItem value="digital">Digital Delivery</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Image URL (Optional)</Label>
                          <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} placeholder="https://..." />
                        </div>
                        <Button type="submit" className="w-full" disabled={createProduct.isPending}>
                          Create Product
                        </Button>
                      </form>
                    </TabsContent>
                    
                    <TabsContent value="bulk">
                      <div className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center flex flex-col items-center">
                        <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                        <h3 className="font-semibold mb-1">Upload CSV File</h3>
                        <p className="text-sm text-muted-foreground mb-4">Drag and drop or click to browse</p>
                        <Button variant="outline">Select File</Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
            </div>

            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-border/50 flex gap-4">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search products..." className="pl-9 bg-slate-50 border-none" />
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground bg-slate-50 border-b border-border/50 uppercase">
                    <tr>
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productsData?.products?.map((product) => (
                      <tr key={product.id} className="border-b border-border/50 hover:bg-slate-50/50">
                        <td className="px-6 py-4 font-medium flex items-center gap-3">
                          <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded bg-slate-100 object-cover" />
                          <span className="line-clamp-1">{product.name}</span>
                        </td>
                        <td className="px-6 py-4 capitalize">{product.category}</td>
                        <td className="px-6 py-4 font-semibold">₹{product.price.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">In Stock</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {(!productsData?.products || productsData.products.length === 0) && (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                          No products found. Add your first product!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}