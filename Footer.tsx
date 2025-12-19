import { Mail, Phone, Instagram, Linkedin, Facebook } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-900 border-t border-white/10">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary flex items-center justify-center">
                <span className="font-heading text-sm font-bold text-black">M</span>
              </div>
              <span className="font-heading text-lg text-white uppercase tracking-wider">Meza Café</span>
            </div>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              Traveling barista team serving handcrafted coffee while creating meaningful first-job experiences for local students.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-3">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <span className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Services</span>
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <span className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Menu</span>
                </Link>
              </li>
              <li>
                <Link href="/book">
                  <span className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Book Now</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-sm text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-3">Contact</h4>
            <div className="space-y-4">
              <a 
                href="mailto:eatwellsb@gmail.com"
                className="flex items-start gap-3 group"
              >
                <Mail className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors break-all">eatwellsb@gmail.com</span>
              </a>
              <a 
                href="tel:574-303-6898"
                className="flex items-start gap-3 group"
              >
                <Phone className="h-4 w-4 text-primary mt-1 shrink-0" />
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors">(574) 303-6898</span>
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-heading text-sm text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-3">Follow Us</h4>
            <div className="space-y-3">
              <a 
                href="https://instagram.com/eatwellsb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <Instagram className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors">Instagram</span>
              </a>
              <a 
                href="https://linkedin.com/company/eatwellsb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <Linkedin className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors">LinkedIn</span>
              </a>
              <a 
                href="https://www.facebook.com/people/Meza-Caf%C3%A9/61573111921355/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <Facebook className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors">Facebook</span>
              </a>
              <a 
                href="https://linktr.ee/eatwellsb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <span className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors text-xs font-bold">🔗</span>
                <span className="font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors">Linktree</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-mono text-xs text-muted-foreground">
              © {currentYear} Meza Café. All rights reserved. Locally sourced. Student-powered. Sustainably crafted.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://linktr.ee/eatwellsb"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                All Links
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
