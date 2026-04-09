import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { motion } from "framer-motion";
import { FileText, Upload, Search, Download, Eye, Presentation, File, BookOpen, Globe, Filter, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

type ResourceType = "pdf" | "slide" | "guide" | "policy";

interface Resource {
  id: number;
  title: string;
  description: string;
  type: ResourceType;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  category: string;
  downloads: number;
  global: boolean;
}

const INITIAL_RESOURCES: Resource[] = [
  { id: 1, title: "Seller Onboarding Guide 2026", description: "Complete step-by-step guide to set up your store on Dejoiy", type: "pdf", size: "2.4 MB", uploadedBy: "Dejoiy Team", uploadedAt: "Apr 2026", category: "Getting Started", downloads: 3120, global: true },
  { id: 2, title: "Product Listing Best Practices", description: "How to write titles, descriptions and upload photos that sell", type: "slide", size: "5.1 MB", uploadedBy: "Marketing", uploadedAt: "Mar 2026", category: "Marketing", downloads: 1870, global: true },
  { id: 3, title: "Dejoiy Express Shipping Policy", description: "Official shipping SLA, packaging standards and return rules", type: "policy", size: "890 KB", uploadedBy: "Legal", uploadedAt: "Feb 2026", category: "Policy", downloads: 2440, global: true },
  { id: 4, title: "Q1 2026 Seller Town Hall Slides", description: "Recap of platform updates, new features and seller roadmap", type: "slide", size: "8.2 MB", uploadedBy: "Product Team", uploadedAt: "Jan 2026", category: "Updates", downloads: 980, global: false },
  { id: 5, title: "Pricing & Commission Structure", description: "Full breakdown of Dejoiy commissions, fees and payout schedules", type: "pdf", size: "1.1 MB", uploadedBy: "Finance", uploadedAt: "Mar 2026", category: "Finance", downloads: 2900, global: true },
  { id: 6, title: "Manpower & Services Hiring Kit", description: "Templates and guidelines for posting service gigs on Dejoiy", type: "guide", size: "3.6 MB", uploadedBy: "HR Team", uploadedAt: "Apr 2026", category: "Services", downloads: 620, global: false },
];

const TYPE_CONFIG: Record<ResourceType, { icon: typeof FileText; color: string; bg: string; label: string }> = {
  pdf: { icon: FileText, color: "text-red-500", bg: "bg-red-50", label: "PDF" },
  slide: { icon: Presentation, color: "text-blue-500", bg: "bg-blue-50", label: "Slides" },
  guide: { icon: BookOpen, color: "text-green-600", bg: "bg-green-50", label: "Guide" },
  policy: { icon: File, color: "text-orange-500", bg: "bg-orange-50", label: "Policy" },
};

const CATEGORIES = ["All", "Getting Started", "Marketing", "Policy", "Updates", "Finance", "Services"];

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>(INITIAL_RESOURCES);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showUpload, setShowUpload] = useState(false);
  const [showGlobal, setShowGlobal] = useState(false);
  const { toast } = useToast();

  const [uploadForm, setUploadForm] = useState({
    title: "", description: "", category: "Getting Started", type: "pdf" as ResourceType, global: false,
  });

  const filtered = resources.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase());
    const matchesCat = activeCategory === "All" || r.category === activeCategory;
    const matchesGlobal = !showGlobal || r.global;
    return matchesSearch && matchesCat && matchesGlobal;
  });

  const handleUpload = () => {
    if (!uploadForm.title.trim()) { toast({ title: "Title is required", variant: "destructive" }); return; }
    const newResource: Resource = {
      id: Date.now(),
      title: uploadForm.title,
      description: uploadForm.description || "No description provided.",
      type: uploadForm.type,
      size: "—",
      uploadedBy: "You",
      uploadedAt: "Just now",
      category: uploadForm.category,
      downloads: 0,
      global: uploadForm.global,
    };
    setResources((prev) => [newResource, ...prev]);
    setUploadForm({ title: "", description: "", category: "Getting Started", type: "pdf", global: false });
    setShowUpload(false);
    toast({ title: "Resource uploaded!", description: `"${newResource.title}" has been added.` });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">

        {/* Hero */}
        <section className="bg-primary py-16 px-4 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2" />
          <div className="container mx-auto relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium">
              <File className="w-4 h-4 text-accent" />
              Dejoiy Resource Center
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-poppins">
              Slides, PDFs &amp; <span className="text-accent">Guides</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Access all official Dejoiy documents, seller guides, policy files, and presentation slides in one place.
            </p>
          </div>
        </section>

        {/* Controls */}
        <section className="sticky top-16 z-20 bg-background border-b border-border/40 shadow-sm py-4 px-4">
          <div className="container mx-auto flex flex-wrap gap-3 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                    activeCategory === cat
                      ? "bg-primary text-white border-primary"
                      : "bg-white border-border/50 text-slate-600 hover:border-primary/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search resources..."
                  className="pl-9 h-9 rounded-full w-52 bg-muted/50 border-none"
                />
              </div>
              <button
                onClick={() => setShowGlobal(!showGlobal)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  showGlobal ? "bg-secondary/10 text-secondary border-secondary/30" : "bg-white border-border/50 text-slate-600"
                }`}
              >
                <Globe className="w-4 h-4" /> Global Only
              </button>
              <Button onClick={() => setShowUpload(true)} size="sm" className="bg-primary text-white rounded-full gap-1.5">
                <Plus className="w-4 h-4" /> Upload
              </Button>
            </div>
          </div>
        </section>

        {/* Resource Grid */}
        <section className="py-10 px-4">
          <div className="container mx-auto">
            {filtered.length === 0 ? (
              <div className="text-center py-24 text-muted-foreground">
                <File className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p className="text-lg">No resources found.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((res, i) => {
                  const cfg = TYPE_CONFIG[res.type];
                  return (
                    <motion.div
                      key={res.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-card border border-border/50 rounded-2xl p-5 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl ${cfg.bg} flex items-center justify-center shrink-0`}>
                          <cfg.icon className={`w-6 h-6 ${cfg.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">{res.title}</h3>
                            {res.global && (
                              <span className="shrink-0 flex items-center gap-0.5 bg-secondary/10 text-secondary text-xs px-2 py-0.5 rounded-full font-medium">
                                <Globe className="w-3 h-3" /> Global
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{res.description}</p>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                        <div className="text-xs text-muted-foreground space-y-0.5">
                          <p>{res.uploadedBy} · {res.uploadedAt}</p>
                          <p>{res.size} · {res.downloads.toLocaleString()} downloads</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 rounded-lg bg-muted/50 hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg bg-primary/10 hover:bg-primary text-primary hover:text-white transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Upload Modal */}
        {showUpload && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Upload Resource</h2>
                <button onClick={() => setShowUpload(false)} className="p-1.5 rounded-full hover:bg-muted">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Title *</Label>
                  <Input value={uploadForm.title} onChange={(e) => setUploadForm(f => ({ ...f, title: e.target.value }))} placeholder="Document title" />
                </div>
                <div className="space-y-1.5">
                  <Label>Description</Label>
                  <Input value={uploadForm.description} onChange={(e) => setUploadForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Type</Label>
                    <select
                      value={uploadForm.type}
                      onChange={(e) => setUploadForm(f => ({ ...f, type: e.target.value as ResourceType }))}
                      className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background"
                    >
                      <option value="pdf">PDF</option>
                      <option value="slide">Slides</option>
                      <option value="guide">Guide</option>
                      <option value="policy">Policy</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Category</Label>
                    <select
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full h-10 rounded-lg border border-input px-3 text-sm bg-background"
                    >
                      {CATEGORIES.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                {/* File upload area */}
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/40 transition-colors">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Click to upload or drag & drop</p>
                  <p className="text-xs text-muted-foreground mt-1">PDF, PPTX, DOCX up to 50MB</p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    id="global-check"
                    type="checkbox"
                    checked={uploadForm.global}
                    onChange={(e) => setUploadForm(f => ({ ...f, global: e.target.checked }))}
                    className="rounded"
                  />
                  <label htmlFor="global-check" className="text-sm font-medium flex items-center gap-1.5 cursor-pointer">
                    <Globe className="w-4 h-4 text-secondary" />
                    Make globally visible (public to all users)
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1" onClick={() => setShowUpload(false)}>Cancel</Button>
                <Button className="flex-1 bg-primary text-white gap-2" onClick={handleUpload}>
                  <Upload className="w-4 h-4" /> Upload
                </Button>
              </div>
            </motion.div>
          </div>
        )}

      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}
