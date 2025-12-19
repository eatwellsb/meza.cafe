import { Link, useLocation } from "wouter";
import { Coffee, Menu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "Menu", path: "/menu" },
    { label: "Portfolio", path: "/portfolio" },
    { label: "Book Now", path: "/book" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Coffee className="h-8 w-8 text-primary transition-transform group-hover:rotate-12" />
            <span className="font-heading text-2xl font-bold tracking-wider uppercase">
              Meza<span className="text-primary">Café</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link 
                key={item.path} 
                href={item.path}
                className={cn(
                  "font-mono text-sm uppercase tracking-widest hover:text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-primary after:transition-all after:duration-300",
                  location === item.path
                    ? "text-primary after:w-full"
                    : "text-muted-foreground after:w-0 hover:after:w-full"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book">
              <Button className="btn-industrial ml-4">
                Get a Quote
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors active:scale-95 duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu className="h-8 w-8" />
          </button>
        </div>

        {/* Mobile Navigation Component */}
        <MobileNav 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)} 
          navItems={navItems}
        />
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
