import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JoiChatWidget } from "@/components/shared/JoiChatWidget";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  PlayCircle, BookOpen, Award, Users, Clock, Star,
  ChevronRight, Zap, Shield, TrendingUp, Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";

const COURSES = [
  {
    id: 1,
    title: "Seller Kickstart: Launch Your First Store",
    category: "Getting Started",
    instructor: "Dejoiy Team",
    duration: "2h 15m",
    lessons: 12,
    rating: 4.9,
    students: 3210,
    level: "Beginner",
    icon: Zap,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-500",
    free: true,
  },
  {
    id: 2,
    title: "Product Photography & Listing Mastery",
    category: "Marketing",
    instructor: "Priya Mehta",
    duration: "3h 40m",
    lessons: 18,
    rating: 4.8,
    students: 1820,
    level: "Intermediate",
    icon: Star,
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500",
    free: false,
    price: 499,
  },
  {
    id: 3,
    title: "Scaling Sales with Dejoiy Express",
    category: "Logistics",
    instructor: "Amit Joshi",
    duration: "1h 50m",
    lessons: 9,
    rating: 4.7,
    students: 960,
    level: "Intermediate",
    icon: TrendingUp,
    color: "from-accent/20 to-yellow-500/20",
    iconColor: "text-accent",
    free: false,
    price: 299,
  },
  {
    id: 4,
    title: "Role-Based Teams: Hiring & Managing Staff",
    category: "Management",
    instructor: "Neha Singh",
    duration: "2h 30m",
    lessons: 14,
    rating: 4.9,
    students: 725,
    level: "Advanced",
    icon: Users,
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-600",
    free: true,
  },
  {
    id: 5,
    title: "Dejoiy Policy & Compliance Essentials",
    category: "Compliance",
    instructor: "Legal Team",
    duration: "1h 20m",
    lessons: 7,
    rating: 4.6,
    students: 2100,
    level: "Beginner",
    icon: Shield,
    color: "from-red-500/20 to-rose-500/20",
    iconColor: "text-red-500",
    free: true,
  },
  {
    id: 6,
    title: "Global Selling: Export & International Orders",
    category: "Global",
    instructor: "Rajan Kapoor",
    duration: "4h 10m",
    lessons: 22,
    rating: 4.8,
    students: 530,
    level: "Advanced",
    icon: Globe,
    color: "from-indigo-500/20 to-blue-600/20",
    iconColor: "text-indigo-500",
    free: false,
    price: 799,
  },
];

const CERTIFICATIONS = [
  { title: "Certified Dejoiy Seller", icon: Award, desc: "Prove you're a top-tier seller on India's premium marketplace" },
  { title: "Express Fulfilment Pro", icon: Zap, desc: "Mastery of Dejoiy Express logistics and delivery operations" },
  { title: "Marketplace Marketing Expert", icon: TrendingUp, desc: "Advanced product listing and advertising strategies" },
];

export default function TrainingCenter() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">

        {/* Hero */}
        <section className="bg-primary text-white py-20 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2" />
          <div className="container mx-auto relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm font-medium">
                <BookOpen className="w-4 h-4 text-accent" />
                Dejoiy Training Center
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold font-poppins">
                Learn. Grow. <span className="text-accent">Excel.</span>
              </h1>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                Free and paid courses, certifications, and live workshops — built exclusively for Dejoiy sellers and partners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent text-primary font-bold rounded-full px-8">
                  Browse All Courses
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white bg-transparent rounded-full px-8">
                  View Certifications
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-md mx-auto pt-8">
                {[["50+", "Courses"], ["12K+", "Students"], ["4.8★", "Rating"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-accent">{val}</div>
                    <div className="text-sm text-blue-200">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Courses */}
        <section className="py-16 container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-bold font-poppins">Featured Courses</h2>
            <button className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className={`h-36 bg-gradient-to-br ${course.color} flex items-center justify-center relative`}>
                  <div className="w-16 h-16 rounded-2xl bg-white/60 backdrop-blur flex items-center justify-center">
                    <course.icon className={`w-8 h-8 ${course.iconColor}`} />
                  </div>
                  <div className="absolute top-3 left-3 bg-white/80 text-xs font-semibold text-slate-800 px-2.5 py-1 rounded-full">
                    {course.category}
                  </div>
                  {course.free ? (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">FREE</div>
                  ) : (
                    <div className="absolute top-3 right-3 bg-accent text-primary text-xs font-bold px-2.5 py-1 rounded-full">₹{course.price}</div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-base leading-snug mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">By {course.instructor}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                    <span className="flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5" /> {course.lessons} lessons</span>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sm font-medium text-amber-500">
                      <Star className="w-4 h-4 fill-current" /> {course.rating}
                    </span>
                    <span className="text-xs bg-slate-100 px-2.5 py-1 rounded-full font-medium text-slate-600">{course.level}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16 bg-slate-50 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins mb-3">Earn Certifications</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Stand out to buyers and partners with official Dejoiy credentials.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {CERTIFICATIONS.map((cert) => (
                <motion.div
                  key={cert.title}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-border/50 rounded-2xl p-6 text-center hover:shadow-lg transition-all cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                    <cert.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-bold text-base mb-2">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <JoiChatWidget />
      <Footer />
    </div>
  );
}
