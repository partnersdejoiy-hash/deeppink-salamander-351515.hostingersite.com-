import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";
import {
  LayoutDashboard, Package, Users, Settings, ShoppingCart,
  Search, Filter, CheckCircle, Clock, Truck, XCircle, Eye
} from "lucide-react";
import { useListOrders, useUpdateOrderStatus } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { label: "Overview", href: "/seller-dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/seller-dashboard/products", icon: Package },
  { label: "Orders", href: "/seller-dashboard/orders", icon: ShoppingCart },
  { label: "Staff & Roles", href: "/seller-dashboard/staff", icon: Users },
  { label: "Settings", href: "/seller-dashboard/settings", icon: Settings },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: Clock },
  processing: { label: "Processing", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Package },
  shipped: { label: "Shipped", color: "bg-purple-100 text-purple-700 border-purple-200", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700 border-green-200", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

export default function OrdersDashboard() {
  const sellerId = 1;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { data: ordersData, refetch } = useListOrders({ seller_id: sellerId, limit: 50 });
  const updateStatus = useUpdateOrderStatus();
  const { toast } = useToast();

  const orders = ordersData?.orders ?? [];

  const filtered = orders.filter((o) => {
    const matchesSearch =
      !search ||
      o.buyerName.toLowerCase().includes(search.toLowerCase()) ||
      o.productName.toLowerCase().includes(search.toLowerCase()) ||
      String(o.id).includes(search);
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId: number, newStatus: string) => {
    updateStatus.mutate(
      { id: orderId, data: { status: newStatus as "pending" | "processing" | "shipped" | "delivered" | "cancelled" } },
      {
        onSuccess: () => {
          toast({ title: "Order updated", description: `Order #${orderId} marked as ${newStatus}` });
          refetch();
        },
        onError: () => {
          toast({ title: "Error", description: "Could not update order status", variant: "destructive" });
        },
      }
    );
  };

  const counts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    shipped: orders.filter((o) => o.status === "shipped").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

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
                  item.href === "/seller-dashboard/orders"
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

        {/* Main content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold font-poppins">Orders</h1>
                <p className="text-sm text-muted-foreground mt-1">Manage and track all your customer orders</p>
              </div>
            </div>

            {/* Status filter tabs */}
            <div className="flex flex-wrap gap-2">
              {(["all", "pending", "processing", "shipped", "delivered", "cancelled"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    statusFilter === status
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-slate-600 border-border/50 hover:border-primary/40"
                  }`}
                >
                  {status === "all" ? "All" : STATUS_CONFIG[status].label}
                  <span className="ml-1.5 text-xs opacity-75">({counts[status]})</span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                className="pl-10 bg-white"
                placeholder="Search by buyer name, product or order ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Orders table */}
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <ShoppingCart className="w-12 h-12 text-muted-foreground/40 mb-4" />
                  <h3 className="text-lg font-semibold text-slate-700">No orders found</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {search ? "Try a different search term" : "Orders will appear here once customers start buying"}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-border/50">
                      <tr>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order</th>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      {filtered.map((order) => {
                        const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.pending;
                        const StatusIcon = cfg.icon;
                        return (
                          <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div>
                                <span className="font-mono text-sm font-semibold text-primary">#{order.id}</span>
                                {order.trackingId && (
                                  <p className="text-xs text-muted-foreground mt-0.5">{order.trackingId}</p>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm font-medium text-slate-800">{order.buyerName}</p>
                              <p className="text-xs text-muted-foreground">{order.buyerEmail}</p>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-slate-700 max-w-[180px] truncate">{order.productName}</p>
                              <p className="text-xs text-muted-foreground">Qty: {order.quantity}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm font-bold text-slate-800">
                                ₹{Number(order.totalAmount).toLocaleString()}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.color}`}>
                                <StatusIcon className="w-3 h-3" />
                                {cfg.label}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={order.status}
                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                className="text-xs border border-border/50 rounded-lg px-2 py-1.5 bg-white text-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                                disabled={updateStatus.isPending}
                              >
                                {Object.entries(STATUS_CONFIG).map(([val, conf]) => (
                                  <option key={val} value={val}>{conf.label}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
