import { Link } from "wouter";
import dejoiyLogo from "@assets/537123ce-3c77-4a15-9f68-2d146f759971_1775756561579.png";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 text-slate-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block">
              <img src={dejoiyLogo} alt="Dejoiy" className="h-10 object-contain brightness-0 invert" />
            </Link>
            <p className="text-slate-400 max-w-sm">
              India's premium marketplace powered by Joy. Discover millions of products, hire top professionals, and get express delivery on your favorite items.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Ecosystem</h3>
            <ul className="space-y-4">
              <li><Link href="/marketplace" className="hover:text-accent transition-colors">Marketplace</Link></li>
              <li><Link href="/express" className="hover:text-accent transition-colors">Express Delivery</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/library" className="hover:text-accent transition-colors">Digital Library</Link></li>
              <li><Link href="/training" className="hover:text-accent transition-colors">Training Center</Link></li>
              <li><Link href="/resources" className="hover:text-accent transition-colors">Resources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">For Sellers</h3>
            <ul className="space-y-4">
              <li><Link href="/become-seller" className="hover:text-accent transition-colors">Become a Seller</Link></li>
              <li><Link href="/seller-dashboard" className="hover:text-accent transition-colors">Seller Dashboard</Link></li>
              <li><Link href="/messages" className="hover:text-accent transition-colors">Messages</Link></li>
              <li><Link href="/help" className="hover:text-accent transition-colors">Seller Policies</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm">New Delhi, Delhi 110001, India</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">011 4659 4424</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="text-sm">support-care@dejoiy.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Dejoiy Marketplace. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/help" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/help" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
