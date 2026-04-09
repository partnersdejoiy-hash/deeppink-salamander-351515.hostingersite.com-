import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Settings,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Menu
} from "lucide-react";
import { useGetSellerDashboard } from "@workspace/api-client-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function SellerDashboard() {
  const [location] = useLocation();
  // In a real app we'd get seller ID from auth context
  const sellerId = 1; 
  const { data: dashboardData } = useGetSellerDashboard(sellerId);

  const navItems = [
    { label: "Overview", href: "/seller-dashboard", icon: LayoutDashboard },
    { label: "Products", href: "/seller-dashboard/products", icon: Package },
    { label: "Orders", href: "/seller-dashboard/orders", icon: ShoppingCart },
    { label: "Staff & Roles", href: "/seller-dashboard/staff", icon: Users },
    { label: "Settings", href: "/seller-dashboard/settings", icon: Settings },
  ];

  const mockRevenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 2000 },
    { month: "Apr", revenue: 2780 },
    { month: "May", revenue: 1890 },
    { month: "Jun", revenue: 2390 },
    { month: "Jul", revenue: 3490 },
  ];

  const chartData = dashboardData?.revenueByMonth?.length ? dashboardData.revenueByMonth : mockRevenueData;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-border/50 hidden md:flex flex-col py-6">
          <div className="px-6 mb-8">
            <h2 className="font-bold text-lg">Seller Portal</h2>
            <p className="text-sm text-muted-foreground">Manage your business</p>
          </div>
          
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  location === item.href 
                    ? "bg-primary/10 text-primary" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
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
          <div className="max-w-6xl mx-auto space-y-8">
            
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold font-poppins">Dashboard Overview</h1>
              <div className="text-sm text-muted-foreground bg-white px-3 py-1 rounded-full border border-border/50 shadow-sm">
                Store ID: #{sellerId}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <h3 className="text-2xl font-bold mt-1">₹{dashboardData?.totalRevenue?.toLocaleString() || "1,24,500"}</h3>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                <h3 className="text-2xl font-bold mt-1">{dashboardData?.totalOrders || "842"}</h3>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Package className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Active Products</p>
                <h3 className="text-2xl font-bold mt-1">{dashboardData?.totalProducts || "56"}</h3>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-orange-600" />
                  </div>
                </div>
                <p className="text-sm font-medium text-muted-foreground">Pending Orders</p>
                <h3 className="text-2xl font-bold mt-1 text-orange-600">{dashboardData?.pendingOrders || "12"}</h3>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-sm">
              <h2 className="text-lg font-bold mb-6">Revenue Trend</h2>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B' }} tickFormatter={(val) => `₹${val}`} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(val: number) => [`₹${val}`, 'Revenue']}
                    />
                    <Line type="monotone" dataKey="revenue" stroke="#0B2D5B" strokeWidth={3} dot={{ r: 4, fill: '#0B2D5B' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}