import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";
import {
  LayoutDashboard, Package, Users, Settings, ShoppingCart,
  Store, Bell, CreditCard, Shield, Globe, Save, Check
} from "lucide-react";
import { useGetSeller, useCreateSeller } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { label: "Overview", href: "/seller-dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/seller-dashboard/products", icon: Package },
  { label: "Orders", href: "/seller-dashboard/orders", icon: ShoppingCart },
  { label: "Staff & Roles", href: "/seller-dashboard/staff", icon: Users },
  { label: "Settings", href: "/seller-dashboard/settings", icon: Settings },
];

const TABS = [
  { id: "store", label: "Store Profile", icon: Store },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsDashboard() {
  const sellerId = 1;
  const { data: sellerData } = useGetSeller(sellerId);
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState("store");
  const [saved, setSaved] = useState(false);

  const [storeForm, setStoreForm] = useState({
    storeName: "",
    ownerName: "",
    email: "",
    description: "",
    website: "",
    categories: "",
  });

  const [notifications, setNotifications] = useState({
    newOrder: true,
    orderShipped: true,
    orderDelivered: true,
    newReview: false,
    lowStock: true,
    weeklyReport: false,
    marketingEmails: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
  });

  const handleStoreSave = () => {
    setSaved(true);
    toast({ title: "Settings saved", description: "Your store profile has been updated." });
    setTimeout(() => setSaved(false), 2000);
  };

  const storeValues = {
    storeName: storeForm.storeName || sellerData?.storeName || "TechBazaar India",
    ownerName: storeForm.ownerName || sellerData?.ownerName || "Rahul Sharma",
    email: storeForm.email || sellerData?.email || "rahul@techbazaar.in",
    description: storeForm.description || sellerData?.description || "Premium electronics from verified brands.",
    website: storeForm.website || "https://techbazaar.in",
    categories: storeForm.categories || (sellerData?.categories ?? []).join(", ") || "Electronics, Gadgets",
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
                  item.href === "/seller-dashboard/settings"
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
          <div className="max-w-4xl mx-auto space-y-6">
            <div>
              <h1 className="text-2xl font-bold font-poppins">Settings</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage your store preferences and account settings</p>
            </div>

            <div className="flex gap-6">
              {/* Settings tabs (left) */}
              <div className="w-48 flex-shrink-0">
                <nav className="space-y-1">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                        activeTab === tab.id
                          ? "bg-primary/10 text-primary"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <tab.icon className="w-4 h-4 flex-shrink-0" />
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Settings panel (right) */}
              <div className="flex-1 bg-white rounded-2xl border border-border/50 shadow-sm p-6 space-y-6">

                {/* Store Profile */}
                {activeTab === "store" && (
                  <>
                    <div>
                      <h2 className="text-lg font-bold">Store Profile</h2>
                      <p className="text-sm text-muted-foreground">Update your store information visible to buyers</p>
                    </div>
                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Store Name</Label>
                        <Input
                          value={storeValues.storeName}
                          onChange={(e) => setStoreForm((f) => ({ ...f, storeName: e.target.value }))}
                          placeholder="Your store name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Owner Name</Label>
                        <Input
                          value={storeValues.ownerName}
                          onChange={(e) => setStoreForm((f) => ({ ...f, ownerName: e.target.value }))}
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Contact Email</Label>
                        <Input
                          type="email"
                          value={storeValues.email}
                          onChange={(e) => setStoreForm((f) => ({ ...f, email: e.target.value }))}
                          placeholder="store@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Website</Label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            className="pl-9"
                            value={storeValues.website}
                            onChange={(e) => setStoreForm((f) => ({ ...f, website: e.target.value }))}
                            placeholder="https://yourstore.com"
                          />
                        </div>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Store Description</Label>
                        <textarea
                          className="w-full min-h-[100px] rounded-lg border border-input px-3 py-2 text-sm bg-background resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                          value={storeValues.description}
                          onChange={(e) => setStoreForm((f) => ({ ...f, description: e.target.value }))}
                          placeholder="Tell buyers about your store..."
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Categories (comma-separated)</Label>
                        <Input
                          value={storeValues.categories}
                          onChange={(e) => setStoreForm((f) => ({ ...f, categories: e.target.value }))}
                          placeholder="Electronics, Gadgets, Accessories"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button
                        onClick={handleStoreSave}
                        className="bg-primary text-white gap-2"
                      >
                        {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                        {saved ? "Saved!" : "Save Changes"}
                      </Button>
                    </div>
                  </>
                )}

                {/* Notifications */}
                {activeTab === "notifications" && (
                  <>
                    <div>
                      <h2 className="text-lg font-bold">Notification Preferences</h2>
                      <p className="text-sm text-muted-foreground">Choose what you want to be notified about</p>
                    </div>
                    <Separator />

                    <div className="space-y-5">
                      {[
                        { key: "newOrder", label: "New Order", desc: "When a customer places a new order in your store" },
                        { key: "orderShipped", label: "Order Shipped", desc: "When an order is marked as shipped" },
                        { key: "orderDelivered", label: "Order Delivered", desc: "When an order is successfully delivered" },
                        { key: "newReview", label: "New Review", desc: "When a buyer leaves a product review" },
                        { key: "lowStock", label: "Low Stock Alert", desc: "When a product falls below 5 units" },
                        { key: "weeklyReport", label: "Weekly Sales Report", desc: "Receive a weekly summary every Monday" },
                        { key: "marketingEmails", label: "Marketing Emails", desc: "Tips, offers, and platform updates from Dejoiy" },
                      ].map(({ key, label, desc }) => (
                        <div key={key} className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-medium">{label}</p>
                            <p className="text-xs text-muted-foreground">{desc}</p>
                          </div>
                          <Switch
                            checked={notifications[key as keyof typeof notifications]}
                            onCheckedChange={(val) => {
                              setNotifications((n) => ({ ...n, [key]: val }));
                              toast({ title: `${label} ${val ? "enabled" : "disabled"}` });
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Payments */}
                {activeTab === "payments" && (
                  <>
                    <div>
                      <h2 className="text-lg font-bold">Payment & Payout Settings</h2>
                      <p className="text-sm text-muted-foreground">Manage how you receive payments from Dejoiy</p>
                    </div>
                    <Separator />

                    <div className="space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-green-800">Bank Account Linked</p>
                          <p className="text-xs text-green-700 mt-0.5">HDFC Bank ••••6721 — Savings Account</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Account Holder Name</Label>
                          <Input defaultValue="Rahul Sharma" />
                        </div>
                        <div className="space-y-2">
                          <Label>Bank Name</Label>
                          <Input defaultValue="HDFC Bank" />
                        </div>
                        <div className="space-y-2">
                          <Label>Account Number</Label>
                          <Input defaultValue="••••••••6721" type="password" />
                        </div>
                        <div className="space-y-2">
                          <Label>IFSC Code</Label>
                          <Input defaultValue="HDFC0001234" />
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-4 space-y-2 border border-border/50">
                        <p className="text-sm font-semibold">Payout Schedule</p>
                        <div className="grid grid-cols-3 gap-3">
                          {["Weekly", "Bi-weekly", "Monthly"].map((opt) => (
                            <button
                              key={opt}
                              className={`py-2 px-3 rounded-lg text-sm border transition-all ${
                                opt === "Weekly"
                                  ? "bg-primary text-white border-primary"
                                  : "bg-white text-slate-600 border-border/50 hover:border-primary/40"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Commission rate: <span className="font-semibold text-primary">10%</span> per sale
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <Button className="bg-primary text-white gap-2" onClick={() => toast({ title: "Payment settings saved" })}>
                          <Save className="w-4 h-4" />
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  </>
                )}

                {/* Security */}
                {activeTab === "security" && (
                  <>
                    <div>
                      <h2 className="text-lg font-bold">Security Settings</h2>
                      <p className="text-sm text-muted-foreground">Keep your seller account safe and secure</p>
                    </div>
                    <Separator />

                    <div className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Change Password</h3>
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <Label>Current Password</Label>
                            <Input type="password" placeholder="Enter current password" />
                          </div>
                          <div className="space-y-2">
                            <Label>New Password</Label>
                            <Input type="password" placeholder="Minimum 8 characters" />
                          </div>
                          <div className="space-y-2">
                            <Label>Confirm New Password</Label>
                            <Input type="password" placeholder="Re-enter new password" />
                          </div>
                        </div>
                        <Button variant="outline" onClick={() => toast({ title: "Password updated successfully" })}>
                          Update Password
                        </Button>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Two-Factor Authentication</h3>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Enable 2FA</p>
                            <p className="text-xs text-muted-foreground">Add an extra layer of security to your account</p>
                          </div>
                          <Switch
                            checked={security.twoFactor}
                            onCheckedChange={(val) => {
                              setSecurity((s) => ({ ...s, twoFactor: val }));
                              toast({ title: `Two-factor authentication ${val ? "enabled" : "disabled"}` });
                            }}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">Login Alerts</p>
                            <p className="text-xs text-muted-foreground">Get notified when someone logs into your account</p>
                          </div>
                          <Switch
                            checked={security.loginAlerts}
                            onCheckedChange={(val) => {
                              setSecurity((s) => ({ ...s, loginAlerts: val }));
                              toast({ title: `Login alerts ${val ? "enabled" : "disabled"}` });
                            }}
                          />
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-red-600">Danger Zone</h3>
                        <div className="border border-red-200 rounded-xl p-4 space-y-2">
                          <p className="text-sm font-medium">Deactivate Store</p>
                          <p className="text-xs text-muted-foreground">Temporarily hide your store from buyers. You can reactivate at any time.</p>
                          <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 mt-2">
                            Deactivate Store
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                )}

              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
