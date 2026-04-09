import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Users, Package, ShoppingCart, Store,
  TrendingUp, DollarSign, MessageSquare, Settings, Shield,
  AlertCircle, CheckCircle, Clock, Globe, BarChart2,
  ChevronRight, LogOut, Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import dejoiyLogo from "@assets/537123ce-3c77-4a15-9f68-2d146f759971_1775756561579.png";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";

const SIDEBAR = [
  { label: "Overview", icon: LayoutDashboard, id: "overview" },
  { label: "All Sellers", icon: Store, id: "sellers" },
  { label: "All Products", icon: Package, id: "products" },
  { label: "All Orders", icon: ShoppingCart, id: "orders" },
  { label: "Customers", icon: Users, id: "customers" },
  { label: "Messages", icon: MessageSquare, id: "messages" },
  { label: "Analytics", icon: BarChart2, id: "analytics" },
  { label: "Platform Settings", icon: Settings, id: "settings" },
];

const REVENUE_DATA = [
  { month: "Oct", revenue: 38000, orders: 320 },
  { month: "Nov", revenue: 52000, orders: 445 },
  { month: "Dec", revenue: 91000, orders: 780 },
  { month: "Jan", revenue: 67000, orders: 560 },
  { month: "Feb", revenue: 74000, orders: 620 },
  { month: "Mar", revenue: 88000, orders: 710 },
  { month: "Apr", revenue: 1,     orders: 12 },
];

const CATEGORY_DATA = [
  { name: "Electronics", value: 38 },
  { name: "Fashion", value: 22 },
  { name: "Home", value: 18 },
  { name: "Books", value: 11 },
  { name: "Services", value: 11 },
];
const PIE_COLORS = ["#0B2D5B", "#00CFFF", "#F5B700", "#10b981", "#8b5cf6"];

const MOCK_SELLERS = [
  { id: 1, name: "TechBazaar India", owner: "Rahul Sharma", products: 56, orders: 842, revenue: "₹1,24,500", status: "verified", joined: "Jan 2025" },
  { id: 2, name: "FashionHub Delhi", owner: "Priya Singh", products: 143, orders: 2310, revenue: "₹3,82,000", status: "verified", joined: "Mar 2024" },
  { id: 3, name: "HomeDecor Studio", owner: "Amit Gupta", products: 78, orders: 490, revenue: "₹72,800", status: "pending", joined: "Feb 2025" },
  { id: 4, name: "BookWorld India", owner: "Neha Joshi", products: 312, orders: 1840, revenue: "₹2,10,600", status: "verified", joined: "Nov 2023" },
  { id: 5, name: "DigitalServices Pro", owner: "Karan Mehta", products: 22, orders: 180, revenue: "₹44,200", status: "pending", joined: "Apr 2025" },
];

const MOCK_ORDERS = [
  { id: 1, buyer: "Arjun Kumar", seller: "TechBazaar India", product: "Smartphone Pro Max 25", amount: "₹54,999", status: "delivered", date: "Apr 9" },
  { id: 2, buyer: "Sneha Patel", seller: "FashionHub Delhi", product: "Ethnic Kurta Set", amount: "₹2,299", status: "shipped", date: "Apr 8" },
  { id: 3, buyer: "Deepak Verma", seller: "TechBazaar India", product: "Wireless Headphones", amount: "₹2,499", status: "processing", date: "Apr 8" },
  { id: 4, buyer: "Riya Sharma", seller: "HomeDecor Studio", product: "Ceramic Vase Set", amount: "₹1,899", status: "pending", date: "Apr 7" },
  { id: 5, buyer: "Vikram Nair", seller: "BookWorld India", product: "Data Science Handbook", amount: "₹799", status: "delivered", date: "Apr 7" },
];

const STATUS_BADGE: Record<string, string> = {
  delivered: "bg-green-100 text-green-700",
  shipped: "bg-blue-100 text-blue-700",
  processing: "bg-yellow-100 text-yellow-700",
  pending: "bg-orange-100 text-orange-700",
  cancelled: "bg-red-100 text-red-700",
  verified: "bg-green-100 text-green-700",
};

export default function AdminPortal() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sellerSearch, setSellerSearch] = useState("");

  const filteredSellers = MOCK_SELLERS.filter(s =>
    s.name.toLowerCase().includes(sellerSearch.toLowerCase()) ||
    s.owner.toLowerCase().includes(sellerSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen flex bg-[#0B2D5B] text-white">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col bg-[#071a36] border-r border-white/5 py-6 flex-shrink-0">
        <div className="px-6 mb-8">
          <img src={dejoiyLogo} alt="Dejoiy" className="h-9 object-contain brightness-0 invert mb-4" />
          <div className="flex items-center gap-2 bg-[#F5B700]/10 border border-[#F5B700]/30 rounded-lg px-3 py-2">
            <Shield className="w-4 h-4 text-[#F5B700]" />
            <div>
              <p className="text-[#F5B700] text-xs font-bold tracking-wider">SUPER ADMIN</p>
              <p className="text-white/50 text-[10px]">Full Platform Access</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {SIDEBAR.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                activeSection === item.id
                  ? "bg-[#F5B700] text-[#0B2D5B]"
                  : "text-blue-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="px-3 space-y-2 mt-4">
          <Link href="/">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-blue-400 hover:bg-white/5 hover:text-white transition-colors">
              <Globe className="w-5 h-5" />
              View Marketplace
            </button>
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 bg-slate-50 text-slate-900 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-20 bg-white border-b border-border/40 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold font-poppins capitalize">{SIDEBAR.find(s => s.id === activeSection)?.label}</h1>
            <p className="text-xs text-muted-foreground">Dejoiy Super Admin Portal · Full visibility</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 bg-[#0B2D5B] text-white rounded-lg px-3 py-2">
              <Shield className="w-4 h-4 text-[#F5B700]" />
              <span className="text-sm font-semibold">Super Admin</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* ── OVERVIEW ── */}
          {activeSection === "overview" && (
            <div className="space-y-8">
              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Revenue", value: "₹4,86,100", delta: "+18%", icon: DollarSign, color: "blue" },
                  { label: "Total Orders", value: "5,662", delta: "+24%", icon: ShoppingCart, color: "purple" },
                  { label: "Active Sellers", value: "5", delta: "+2", icon: Store, color: "green" },
                  { label: "Registered Buyers", value: "12,840", delta: "+340", icon: Users, color: "orange" },
                ].map((kpi) => (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl border border-border/50 shadow-sm p-5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${kpi.color}-50`}>
                        <kpi.icon className={`w-5 h-5 text-${kpi.color}-600`} />
                      </div>
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{kpi.delta}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{kpi.label}</p>
                    <h3 className="text-2xl font-bold mt-1">{kpi.value}</h3>
                  </motion.div>
                ))}
              </div>

              {/* Revenue Chart + Category Pie */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-border/50 shadow-sm p-6">
                  <h2 className="text-base font-bold mb-4">Platform Revenue (Last 7 Months)</h2>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={REVENUE_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                      <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                      <Line type="monotone" dataKey="revenue" stroke="#0B2D5B" strokeWidth={3} dot={{ r: 4, fill: "#0B2D5B" }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-6">
                  <h2 className="text-base font-bold mb-4">Sales by Category</h2>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie data={CATEGORY_DATA} cx="50%" cy="50%" outerRadius={65} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false}>
                        {CATEGORY_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1.5 mt-2">
                    {CATEGORY_DATA.map((item, i) => (
                      <div key={item.name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                          <span>{item.name}</span>
                        </div>
                        <span className="font-semibold">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold">Recent Orders (Platform-wide)</h2>
                  <button onClick={() => setActiveSection("orders")} className="text-xs text-primary flex items-center gap-1 hover:underline">
                    View All <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs text-muted-foreground border-b border-border/40">
                        <th className="pb-3 font-medium">Order</th>
                        <th className="pb-3 font-medium">Buyer</th>
                        <th className="pb-3 font-medium">Seller</th>
                        <th className="pb-3 font-medium">Product</th>
                        <th className="pb-3 font-medium">Amount</th>
                        <th className="pb-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {MOCK_ORDERS.map(order => (
                        <tr key={order.id} className="hover:bg-slate-50/50">
                          <td className="py-3 font-mono text-xs text-muted-foreground">#{order.id}</td>
                          <td className="py-3 font-medium">{order.buyer}</td>
                          <td className="py-3 text-muted-foreground">{order.seller}</td>
                          <td className="py-3 text-muted-foreground max-w-[140px] truncate">{order.product}</td>
                          <td className="py-3 font-semibold">{order.amount}</td>
                          <td className="py-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${STATUS_BADGE[order.status]}`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── SELLERS ── */}
          {activeSection === "sellers" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Input
                  value={sellerSearch}
                  onChange={(e) => setSellerSearch(e.target.value)}
                  placeholder="Search sellers or owners..."
                  className="max-w-sm h-9 rounded-full"
                />
                <Button className="bg-primary text-white rounded-full text-sm">+ Invite Seller</Button>
              </div>
              <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50/50 border-b border-border/40">
                    <tr className="text-left text-xs text-muted-foreground">
                      <th className="px-5 py-3 font-semibold">Store</th>
                      <th className="px-5 py-3 font-semibold">Owner</th>
                      <th className="px-5 py-3 font-semibold">Products</th>
                      <th className="px-5 py-3 font-semibold">Orders</th>
                      <th className="px-5 py-3 font-semibold">Revenue</th>
                      <th className="px-5 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3 font-semibold">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {filteredSellers.map(seller => (
                      <tr key={seller.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-5 py-3 font-semibold">{seller.name}</td>
                        <td className="px-5 py-3 text-muted-foreground">{seller.owner}</td>
                        <td className="px-5 py-3">{seller.products}</td>
                        <td className="px-5 py-3">{seller.orders.toLocaleString()}</td>
                        <td className="px-5 py-3 font-semibold text-primary">{seller.revenue}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_BADGE[seller.status]}`}>
                            {seller.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-muted-foreground text-xs">{seller.joined}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── ORDERS ── */}
          {activeSection === "orders" && (
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-50/50 border-b border-border/40">
                  <tr className="text-left text-xs text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">#</th>
                    <th className="px-5 py-3 font-semibold">Buyer</th>
                    <th className="px-5 py-3 font-semibold">Seller</th>
                    <th className="px-5 py-3 font-semibold">Product</th>
                    <th className="px-5 py-3 font-semibold">Amount</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {MOCK_ORDERS.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50">
                      <td className="px-5 py-3 font-mono text-xs text-muted-foreground">#{order.id}</td>
                      <td className="px-5 py-3 font-medium">{order.buyer}</td>
                      <td className="px-5 py-3 text-muted-foreground">{order.seller}</td>
                      <td className="px-5 py-3 text-muted-foreground max-w-[160px] truncate">{order.product}</td>
                      <td className="px-5 py-3 font-semibold">{order.amount}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_BADGE[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground text-xs">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── ANALYTICS ── */}
          {activeSection === "analytics" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-border/50 shadow-sm p-6">
                <h2 className="text-base font-bold mb-4">Orders by Month</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                    <Bar dataKey="orders" fill="#00CFFF" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Placeholder sections */}
          {["products", "customers", "messages", "settings"].includes(activeSection) && (
            <div className="flex flex-col items-center justify-center py-32 text-center text-muted-foreground">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                {(() => {
                  const s = SIDEBAR.find(x => x.id === activeSection);
                  return s ? <s.icon className="w-8 h-8 text-primary" /> : null;
                })()}
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-1">{SIDEBAR.find(s => s.id === activeSection)?.label}</h2>
              <p className="text-sm max-w-xs">Full data for this section is being loaded from the database. All records will appear here.</p>
            </div>
          )}
        </div>
      </main>
      <JoiChatWidget userRole="superadmin" />
    </div>
  );
}
