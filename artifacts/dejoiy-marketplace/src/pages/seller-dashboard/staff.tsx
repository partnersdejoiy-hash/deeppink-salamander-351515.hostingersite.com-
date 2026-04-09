import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";
import { LayoutDashboard, Package, Users, Settings, Plus, Shield, ShoppingCart } from "lucide-react";
import { useListSellerStaff, useAddSellerStaff, useListRoles } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function StaffDashboard() {
  const sellerId = 1; 
  const { data: staffData, refetch } = useListSellerStaff(sellerId);
  const { data: rolesData } = useListRoles();
  const addStaff = useAddSellerStaff();
  const { toast } = useToast();
  
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    roleId: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.roleId) return;

    addStaff.mutate({
      id: sellerId,
      data: {
        name: formData.name,
        email: formData.email,
        roleId: parseInt(formData.roleId)
      }
    }, {
      onSuccess: () => {
        toast({ title: "Staff member added successfully" });
        setIsOpen(false);
        refetch();
        setFormData({ name: "", email: "", roleId: "" });
      },
      onError: () => {
        toast({ title: "Error adding staff", variant: "destructive" });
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

  const getRoleBadgeColor = (roleName: string) => {
    switch(roleName?.toLowerCase()) {
      case 'store owner': return 'bg-primary/10 text-primary';
      case 'manager': return 'bg-blue-100 text-blue-700';
      case 'editor': return 'bg-accent/20 text-accent-foreground';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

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
                  item.href === "/seller-dashboard/staff" 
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
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold font-poppins">Staff & Roles</h1>
                <p className="text-sm text-muted-foreground">Manage your team and their permissions</p>
              </div>
              
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="rounded-full gap-2">
                    <Plus className="w-4 h-4" /> Add Staff Member
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Staff Member</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <Label>Assign Role</Label>
                      <Select value={formData.roleId} onValueChange={v => setFormData({...formData, roleId: v})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          {rolesData?.roles?.map(role => (
                            <SelectItem key={role.id} value={role.id.toString()}>{role.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formData.roleId && (
                        <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-border/50 text-xs text-muted-foreground">
                          <p className="font-semibold text-foreground mb-1">Permissions:</p>
                          <div className="flex flex-wrap gap-1">
                            {rolesData?.roles?.find(r => r.id.toString() === formData.roleId)?.permissions.map(p => (
                              <span key={p} className="bg-white border px-1.5 py-0.5 rounded">{p}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <Button type="submit" className="w-full mt-4" disabled={addStaff.isPending || !formData.roleId}>
                      Send Invite
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {staffData?.staff?.map((member) => (
                <div key={member.id} className="bg-white rounded-2xl border border-border/50 p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-lg text-slate-500">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider w-fit ${getRoleBadgeColor(member.roleName)}`}>
                      {member.roleName}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Shield className="w-3 h-3" />
                      {member.permissions.length} permissions
                    </div>
                  </div>
                </div>
              ))}
              {(!staffData?.staff || staffData.staff.length === 0) && (
                <div className="text-center py-12 bg-white rounded-2xl border border-border/50">
                  <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="font-medium text-lg">No staff members yet</h3>
                  <p className="text-muted-foreground text-sm">Add team members to help manage your store.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}