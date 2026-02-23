import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, Menu, X, ShieldCheck, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Areas Covered', href: '/areas-covered' },
  ];

  const serviceLinks = [
    { name: 'Electrical Systems', desc: 'Comprehensive residential installations', href: '/services#electrical-systems' },
    { name: 'Access Control', desc: 'Secure & manageable entry solutions', href: '/services#access-control-systems' },
    { name: 'Security Systems', desc: 'Advanced CCTV & alarms', href: '/services#security-systems' },
    { name: 'Networking', desc: 'High-speed connectivity & media', href: '/services#networking-&-connectivity' },
    { name: 'Fault Finding', desc: 'Expert diagnostics & repair', href: '/services#fault-finding' },
    { name: 'Satellite & Aerial', desc: 'Professional broadcast installations', href: '/services#satellite-&-aerial-solutions' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-accent selection:text-white">
      <div className={cn(
        "bg-primary text-primary-foreground py-2 text-[11px] transition-all duration-500 overflow-hidden",
        isScrolled ? "h-0 py-0 opacity-0" : "h-auto opacity-100"
      )}>
        <div className="container flex flex-row items-center justify-between gap-3">
          <a href="tel:07511388892" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-black tracking-wide text-white hover:text-accent transition-colors">
            <Phone className="h-3.5 w-3.5 text-accent" />
            07511 388 892
          </a>
          <a href="/contact" className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-white/90 hover:text-accent transition-colors">
            <Mail className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">Contact Us Online</span>
            <span className="sm:hidden">Contact Us</span>
          </a>
        </div>
      </div>

      {/* Floating Header */}
      <header
        className={cn(
          "fixed left-0 right-0 z-[100] transition-all duration-700 px-4 lg:px-12 pointer-events-none",
          isScrolled ? "top-0 py-4" : "top-[36px] py-4"
        )}
      >
        <div className={cn(
          "container mx-auto flex items-center justify-between transition-all duration-700 rounded-[40px] px-8 lg:px-12 py-4 pointer-events-auto",
          isScrolled
            ? "glass-quartz bg-white/90 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] backdrop-blur-3xl border-white/40"
            : "bg-black/20 border border-white/10 backdrop-blur-sm"
        )}>
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative">
                <div className="w-20 h-20 relative flex items-center justify-center -ml-4">
                  {/* Logo for Initial State (Dark Blue Circle) - Visible when NOT scrolled */}
                  <img
                    src="/images/logo-recolored.png"
                    alt="Electrikfix Logo"
                    className={cn(
                      "w-full h-full object-contain absolute inset-0 transition-opacity duration-700 ease-in-out",
                      isScrolled ? "opacity-0" : "opacity-100"
                    )}
                  />
                  {/* Logo for Scrolled State (White Circle) - Visible when Scrolled */}
                  <img
                    src="/images/logo-white-transparent.png"
                    alt="Electrikfix Logo"
                    className={cn(
                      "w-[85%] h-[85%] object-contain absolute inset-0 m-auto transition-opacity duration-700 ease-in-out",
                      isScrolled ? "opacity-100" : "opacity-0"
                    )}
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "text-2xl font-black tracking-tighter uppercase italic leading-none transition-colors duration-500",
                  isScrolled ? "text-primary" : "text-white"
                )}>
                  Electrik<span className="text-accent">fix</span>
                </span>
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.4em] mt-1 transition-colors duration-500",
                  isScrolled ? "text-muted-foreground" : "text-white/60"
                )}>
                  Pro Services
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 relative">
            {navLinks.map((link) => {
              const isActive = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <div className="group relative px-6 py-3 flex items-center transition-all duration-500 cursor-pointer">
                    <span className={cn(
                      "text-base font-black uppercase tracking-tight italic transition-all duration-500 leading-none",
                      isActive ? "text-accent translate-x-1" : (isScrolled ? "text-primary/60 group-hover:text-primary" : "text-white/70 group-hover:text-white"),
                      !isActive && "group-hover:translate-x-1"
                    )}>
                      {link.name}
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Services Dropdown */}
            <div
              className="relative group px-6 py-3 flex items-center cursor-pointer"
              onMouseEnter={() => setIsServicesHovered(true)}
              onMouseLeave={() => setIsServicesHovered(false)}
            >
              <div className="flex flex-col relative">
                <Link href="/services">
                  <span className={cn(
                    "text-base font-black uppercase tracking-tight italic transition-all duration-500 leading-none flex items-center gap-1",
                    isServicesHovered ? (isScrolled ? "text-primary translate-x-1" : "text-white translate-x-1") : (isScrolled ? "text-primary/60" : "text-white/70")
                  )}>
                    Services <ChevronDown size={14} className={cn("transition-transform duration-500", isServicesHovered && "rotate-180")} />
                  </span>
                </Link>

              </div>

              <AnimatePresence>
                {isServicesHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-[-20px] w-[320px] mt-6 glass-quartz bg-white/95 border-white/40 rounded-[24px] overflow-hidden shadow-2xl p-2 flex flex-col gap-1"
                  >
                    {serviceLinks.map((sub) => (
                      <Link key={sub.href} href={sub.href}>
                        <div className="group/sub flex items-center gap-4 p-4 rounded-xl hover:bg-secondary/50 transition-all cursor-pointer">
                          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover/sub:text-accent group-hover/sub:bg-accent/10 transition-all shrink-0">
                            <Zap size={18} />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-black uppercase tracking-wider text-primary group-hover/sub:text-accent transition-colors leading-none mb-1.5">
                              {sub.name}
                            </span>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">
                              {sub.desc}
                            </span>
                          </div>
                          <ArrowRight size={14} className="ml-auto text-accent opacity-0 group-hover/sub:opacity-100 -translate-x-2 group-hover/sub:translate-x-0 transition-all" />
                        </div>
                      </Link>
                    ))}
                    <div className="h-[1px] bg-primary/5 my-1 mx-2"></div>
                    <Link href="/services">
                      <div className="block px-4 py-3 rounded-xl hover:bg-secondary/30 transition-colors cursor-pointer group/item text-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary/60 group-hover/item:text-primary transition-colors">
                          View Full Catalog
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-white/40 backdrop-blur-md">
              <ShieldCheck size={14} className="text-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary leading-none">Certified & Insured</span>
            </div>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-white font-black italic rounded-xl px-6 py-5 shadow-lg shadow-primary/20 border-t border-white/20">
                GET QUOTE
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center bg-secondary rounded-xl text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={cn(
          "fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-all duration-500 flex flex-col items-center justify-center gap-8",
          isMobileMenuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-full pointer-events-none"
        )}>
          <div className="absolute top-8 left-8 opacity-5 pointer-events-none text-primary">
            <Zap size={200} />
          </div>

          <div className="flex flex-col items-center gap-6 w-full max-w-sm px-6">
            {[...navLinks, { name: 'Services', href: '/services' }].map((link) => (
              <Link key={link.href} href={link.href}>
                <div
                  className="group w-full flex items-center justify-between border-b border-border pb-4 cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-3xl font-black italic text-primary group-hover:text-accent transition-colors uppercase tracking-tighter">
                    {link.name}
                  </span>
                </div>
              </Link>
            ))}
            <Link href="/contact">
              <Button className="w-full mt-8 bg-accent hover:bg-accent/90 text-white font-black italic py-6 text-lg rounded-xl shadow-xl">
                BOOK NOW
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative bg-primary pt-32 pb-12 overflow-hidden text-white">
        {/* Massive Background Text */}
        <div className="absolute bottom-0 left-0 w-full select-none pointer-events-none opacity-[0.03] transform translate-y-1/4 leading-none font-black italic text-[20vw] tracking-tighter uppercase whitespace-nowrap">
          ELECTRIKFIX
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            {/* Brand Column */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <Link href="/">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center text-accent font-black text-2xl italic group-hover:bg-accent group-hover:text-white transition-all">E</div>
                  <div className="flex flex-col">
                    <span className="text-2xl font-black tracking-tighter uppercase italic text-white">
                      ELECTRIK<span className="text-accent">FIX</span>
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/40">
                      Professional Services
                    </span>
                  </div>
                </div>
              </Link>

              <p className="text-lg text-white/60 leading-relaxed max-w-md font-medium">
                Setting the standard for electrical excellence in London. Precision engineering for residential and commercial portfolios.
              </p>

              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">Headquarters</span>
                  <span className="text-sm font-bold text-white/80">London, UK</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">Support</span>
                  <span className="text-sm font-bold text-white/80">Priority Response Team</span>
                </div>
              </div>
            </div>

            {/* Navigation Matrix */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-accent">Services</h4>
                <ul className="space-y-4">
                  {['Residential', 'Commercial', 'Emergency', 'Smart Home', 'Inspections'].map((item) => (
                    <li key={item}>
                      <Link href="/services">
                        <span className="text-sm font-bold text-white/40 hover:text-white transition-all flex items-center gap-2 group cursor-pointer">
                          <span className="w-0 h-[1px] bg-accent transition-all group-hover:w-3"></span>
                          {item}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-accent">Company</h4>
                <ul className="space-y-4">
                  {[
                    { name: 'About Us', href: '/about' },
                    { name: 'Services', href: '/services' },

                    { name: 'Help & Advice', href: '/contact' },
                    { name: 'Get Quote', href: '/contact' },
                    { name: 'Blog', href: '/blog' }
                  ].map((item) => (
                    <li key={item.name}>
                      <Link href={item.href}>
                        <span className="text-sm font-bold text-white/40 hover:text-white transition-all flex items-center gap-2 group cursor-pointer">
                          <span className="w-0 h-[1px] bg-accent transition-all group-hover:w-3"></span>
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1 space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-accent">Contact</h4>
                <div className="bg-white/5 p-6 rounded-[24px] border border-white/10 space-y-4 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={14} className="text-accent" />
                    <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Certified Support Team</span>
                  </div>
                  <div className="text-sm font-bold text-white">
                    Need urgent help? <br />
                    <a href="tel:07511388892" className="text-accent text-lg hover:text-white transition-colors">07511 388 892</a>
                  </div>
                  <Link href="/contact">
                    <Button size="sm" className="w-full bg-white/10 hover:bg-accent text-white border-none rounded-lg text-xs font-bold uppercase tracking-wider">
                      Email Us
                    </Button>
                  </Link>                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">© {new Date().getFullYear()} Electrikfix Ltd</span>
            <div className="flex gap-6">
              <Link href="/privacy"><span className="text-[10px] font-bold hover:text-white transition-colors uppercase tracking-widest cursor-pointer">Privacy</span></Link>
              <Link href="/terms"><span className="text-[10px] font-bold hover:text-white transition-colors uppercase tracking-widest cursor-pointer">Terms</span></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
