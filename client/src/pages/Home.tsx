import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ArrowRight, ShieldCheck, Zap, Home as HomeIcon, Building2, Wrench, Quote, CheckCircle2, Star, Clock, Lock, Flame, Cable, Phone, Factory, ClipboardCheck, Ruler, Hammer, Shield, ThumbsUp, ChevronRight, MessageSquare, CheckCircle, Menu, X, Settings, FileText, Calendar, Camera, ShieldAlert, Cpu, Leaf, MapPin } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";


const SERVICES = [
  {
    icon: HomeIcon,
    title: "Electrical Systems",
    desc: "Comprehensive electrical installation services tailored to residential properties.",
    image: "/images/services/full-house-rewiring.jpg",
    features: ["Wiring & Re-wiring", "Additional Sockets", "Compliance Testing"]
  },
  {
    icon: Lock,
    title: "Access Control Systems",
    desc: "Enhance your property’s security and convenience with our access control solutions.",
    image: "/images/services/access-control.jpg", // Needs image mapping
    features: ["Door Entry Systems", "User-friendly Access", "Advanced Tailored Systems"]
  },
  {
    icon: ShieldCheck,
    title: "Security Systems",
    desc: "Protect your home with our advanced security system solutions.",
    image: "/images/services/cctv.jpg",
    features: ["CCTV Installation", "Intruder Alarms", "Fire Alarm Systems"]
  },
  {
    icon: Cpu,
    title: "Networking & Connectivity",
    desc: "Stay connected with our cutting-edge connectivity solutions.",
    image: "/images/services/networking.jpg",
    features: ["Reliable Installations", "Seamless Internet", "IPTV Systems"]
  },
  {
    icon: Wrench,
    title: "Fault Finding",
    desc: "Our fault finding services ensure the safety and longevity of your electrical systems.",
    image: "/images/services/emergency-repair.jpg",
    features: ["Accurate Diagnostics", "Effective Repairs", "Preventative Maintenance"]
  },
  {
    icon: Camera,
    title: "Satellite & Aerial Solutions",
    desc: "Enjoy uninterrupted entertainment with our professional installation services.",
    image: "/images/services/satellite.jpg",
    features: ["Satellite Installation", "Aerial Installation", "Clear Broadcast Signals"]
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah T.",
    company: "Northolt based Client",
    quote: "The team was professional and efficient! They installed our CCTV and fire alarm systems flawlessly. I felt reassured by their knowledge and attention to detail. Highly recommend for anyone needing reliable security solutions!",
    verified: true
  },
  {
    id: 2,
    name: "John M.",
    company: "Ealing based Client",
    quote: "Fantastic service from start to finish. The electricians were on time, explained the process clearly, and left everything spotless after the installation. Their pricing is transparent, and the work was completed to the highest standard!",
    verified: true
  },
  {
    id: 3,
    name: "Liam R.",
    company: "Harrow based Client",
    quote: "I contacted them for networking and audio/visual setup in my new office. They were quick, professional, and tailored everything to fit my needs. Now everything runs seamlessly – couldn’t ask for better service!",
    verified: true
  },
  {
    id: 4,
    name: "Emily D.",
    company: "Greenford based Client",
    quote: "Our door entry and satellite system installation was handled perfectly. The team was friendly and knowledgeable, ensuring we were fully set up before leaving. Affordable prices and exceptional service – thank you!",
    verified: true
  }
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const nextTestimonial = () => setCurrentTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () => setCurrentTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <div className="flex flex-col min-h-screen">

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-32 md:pt-48 pb-16 md:pb-20 overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-premium-clean.jpg"
            alt="Electrical Engineering"
            className="w-full h-full object-cover object-center opacity-80 scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 md:bg-gradient-to-r md:from-black/90 md:via-black/60 md:to-transparent"></div>
          <div className="absolute inset-0 backdrop-blur-[2px]"></div>
        </div>

        <div className="container relative z-10 text-white">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-20 items-center">
            <div className="lg:col-span-7 space-y-8 md:space-y-12 animate-fade-in text-center md:text-left">

              {/* Badges */}
              <div className="flex flex-wrap gap-3 items-center justify-center md:justify-start">
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
                  <ShieldCheck size={16} className="text-accent" />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white/90">NICIEC Approved</span>
                </div>
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
                  <Star size={16} className="text-accent fill-accent" />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white/90">5-Star Rated</span>
                </div>
              </div>

              {/* Main Title */}
              <div className="relative">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[96px] font-black leading-[0.85] tracking-tighter uppercase text-white drop-shadow-2xl">
                  Safe Wiring.<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/55">Smart Solutions.</span><br />
                  <span className="text-accent relative z-10">Guaranteed.</span>
                </h1>
                <div className="absolute -right-12 top-20 hidden lg:block animate-pulse">
                  <Zap size={64} className="text-white/5 rotate-12" />
                </div>
              </div>

              <p className="text-base md:text-xl text-white/70 max-w-xl leading-relaxed font-medium border-l-4 border-accent pl-6 md:pl-8 mx-auto md:mx-0 text-left">
                Safety has been our priority from day one. We deliver reliable electrical solutions for homes and businesses with clear communication, quality workmanship, and fast support when it matters most.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 md:gap-6 pt-2 md:pt-6">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto h-16 md:h-20 px-8 md:px-12 bg-accent text-white text-lg md:text-xl font-black italic uppercase tracking-wider rounded-2xl shadow-[0_20px_40px_-10px_rgba(255,107,0,0.55)] transition-all hover:scale-105 hover:-translate-y-1 hover:brightness-110">
                    Get Free Quote <ArrowRight className="ml-4 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/services" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-16 md:h-20 px-8 md:px-10 bg-transparent text-white border-white/40 hover:bg-white hover:text-primary text-base md:text-lg font-black italic uppercase tracking-wider rounded-2xl transition-all">
                    Service Menu
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Column - Stats & Visuals (hidden on mobile) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-8 animate-fade-in [animation-delay:400ms]">
              {/* Primary Stat Card */}
              <div className="glass-quartz p-10 rounded-[40px] bg-gradient-to-br from-white/10 to-white/5 border-white/10 backdrop-blur-3xl relative overflow-hidden group hover:border-accent/30 transition-all duration-500 shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 text-white scale-150 origin-top-right">
                  <Zap size={200} />
                </div>

                <div className="flex items-center justify-between mb-10">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Service Promise</span>
                    <div className="flex items-center gap-3">
                      <ShieldCheck size={14} className="text-accent" />
                      <span className="text-xs font-black uppercase text-white tracking-wider">Safety-First Delivery</span>
                    </div>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 font-mono text-xs">
                    7+ Years Expertise
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-10">
                  <div>
                    <h3 className="text-5xl font-black italic text-white mb-2 tracking-tighter">500+</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 leading-relaxed">Projects<br />Completed</p>
                  </div>
                  <div>
                    <h3 className="text-5xl font-black italic text-white mb-2 tracking-tighter">24/7</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 leading-relaxed">Emergency<br />Support</p>
                  </div>
                </div>

                <div className="space-y-6 relative z-10 pt-8 border-t border-white/10">
                  <div className="space-y-3">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/50">
                      <span>Response Time</span>
                      <span className="text-accent">Under 60m</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[92%] bg-accent shadow-[0_0_15px_rgba(251,86,7,0.6)] animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Info Card */}
              <div className="glass-quartz p-8 rounded-[32px] bg-white/5 border-white/5 flex items-center gap-6 backdrop-blur-md hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <Phone className="text-white w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-white font-black italic uppercase text-xl mb-1">Need Help Now?</h4>
                  <p className="text-white/60 text-sm font-medium">Call our emergency line for immediate assistance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE SOLUTIONS SECTION (Moved to Top) */}
      <section className="py-32 bg-secondary/30 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        <div className="absolute -left-[20%] top-[20%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end items-start mb-16 lg:mb-24 gap-8 lg:gap-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-accent"></div>
                <h2 className="text-sm font-black uppercase tracking-[0.4em] text-accent">Our Expertise</h2>
              </div>
              <h3 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black italic uppercase tracking-tighter text-primary leading-[0.9]">
                Comprehensive <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">Solutions.</span>
              </h3>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-6 w-full lg:w-auto mt-4 lg:mt-0">
              <p className="text-left lg:text-right text-muted-foreground max-w-md font-medium leading-relaxed">
                We provide end-to-end electrical services for every sector. From initial design to final certification, we handle it all with precision.
              </p>
              <Link href="/services">
                <Button variant="outline" className="border-primary/20 hover:bg-primary hover:text-white text-primary font-bold uppercase tracking-widest px-10 py-8 rounded-2xl transition-all text-sm group">
                  View All Services <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="group relative bg-white rounded-[40px] overflow-hidden border border-white shadow-xl hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-700">
                {/* Image Area */}
                <div className="h-80 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-700"></div>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                  />

                  {/* Floating Icon */}
                  <div className="absolute top-8 right-8 z-20 w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center text-white shadow-2xl group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                    <service.icon size={32} />
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                    <h4 className="text-3xl font-black italic uppercase text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{service.title}</h4>
                    <div className="h-1 w-12 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 pt-6 bg-white relative">
                  <p className="text-muted-foreground font-medium mb-8 leading-relaxed text-lg">{service.desc}</p>

                  <div className="space-y-4 mb-8">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-4 group/item">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover/item:bg-primary/5 transition-colors">
                          <CheckCircle2 size={14} className="text-primary" />
                        </div>
                        <span className="text-sm font-bold text-primary/80 uppercase tracking-wide">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <Link href={`/services`}>
                    <Button className="w-full bg-secondary hover:bg-primary text-primary hover:text-white font-black italic uppercase tracking-wider py-6 rounded-xl transition-all shadow-none hover:shadow-xl">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE SECTION */}
      <section className="py-32 bg-slate-950 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/coverage-bg.png"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"></div>
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <Reveal className="space-y-10">
              <div className="space-y-4">
                <span className="text-accent font-black tracking-[0.3em] uppercase text-sm">Coverage</span>
                <h2 className="text-6xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.9]">
                  Serving All<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">London Areas.</span>
                </h2>
              </div>

              <p className="text-xl text-white/70 leading-relaxed font-medium max-w-lg">
                Our fleet is dedicated to West and North West London for rapid emergency response. We utilize smart dispatching to ensure an engineer reaches you within 60 minutes in these priority zones.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { region: "West London", time: "< 60 Mins Urgent" },
                  { region: "NW London", time: "< 60 Mins Urgent" },
                  { region: "Central London", time: "Same Day Booking" },
                  { region: "Greater London", time: "Scheduled Proj." }
                ].map((item, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md">
                    <h4 className="text-white font-bold uppercase mb-2">{item.region}</h4>
                    <div className="flex items-center gap-2 text-accent text-sm font-mono font-bold">
                      <Clock size={14} /> {item.time}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-accent hover:text-white font-black uppercase tracking-widest px-10 py-6 rounded-xl transition-all">
                    Check Your Postcode
                  </Button>
                </Link>
              </div>
            </Reveal>

            <div className="relative mt-8 lg:mt-0 px-4 lg:px-0">
              <div className="absolute -inset-4 bg-accent/20 rounded-[40px] blur-3xl animate-pulse"></div>
              <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border border-white/10">
                <iframe
                  title="ElectrikFix London Service Area Map"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d158858.47339999988!2d-0.24168!3d51.528308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2suk!4v1708612000000!5m2!1sen!2suk"
                  width="100%"
                  height="500"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.85)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[320px] lg:h-[500px] rounded-[40px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY SERVICES SECTION */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container relative z-10">
          <div className="bg-gradient-to-br from-accent via-orange-500 to-orange-600 rounded-[24px] md:rounded-[40px] p-6 sm:p-10 md:p-16 relative overflow-hidden shadow-2xl">
            {/* Background glow */}
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/20 rounded-full text-white font-bold uppercase tracking-wider text-xs backdrop-blur-sm border border-white/10">
                  <Flame size={14} className="text-yellow-300 animate-pulse" />
                  Rapid Response Unit
                </div>
                <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.9] text-white">
                  Electrical <br /> Emergency?
                </h2>
                <p className="text-xl text-white/90 font-medium max-w-md">
                  Power outage? Dangerous fault? We are on standby for urgent electrical issues every day. No call-out fees for contract customers.
                </p>

                <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex items-start gap-4 backdrop-blur-sm max-w-md">
                  <div className="bg-accent/20 p-2 rounded-lg shrink-0">
                    <Flame size={20} className="text-yellow-300" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-1">Priority Dispatch Zones</h4>
                    <p className="text-white/80 text-sm leading-relaxed">Our 60-minute emergency response is exclusively available within <strong className="text-white">West London (W)</strong> and <strong className="text-white">North West London (NW)</strong> postcodes.</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full pt-2">
                  <a href="tel:07511388892" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full bg-white text-accent hover:bg-slate-100 font-black uppercase tracking-widest h-14 px-8 text-base rounded-xl shadow-lg transition-all">
                      <Phone className="mr-3 w-5 h-5" /> Call Now
                    </Button>
                  </a>
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest h-14 px-8 text-base rounded-xl shadow-lg transition-all border-0">
                      Report Online
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Clock, label: "60 Min Response" },
                  { icon: ShieldCheck, label: "Fully Guaranteed" },
                  { icon: Lock, label: "No Call-Out Fees" },
                  { icon: Star, label: "7+ Years Expertise" }
                ].map((feat, i) => (
                  <div key={i} className="bg-white/15 backdrop-blur-md p-6 rounded-2xl border border-white/20 flex flex-col items-center text-center gap-3">
                    <feat.icon size={32} className="text-white" />
                    <span className="font-bold uppercase tracking-wider text-sm text-white">{feat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY TIPS SECTION */}
      <section className="py-24 bg-white relative">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-accent font-black tracking-[0.3em] uppercase text-sm">Education</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary mt-4 mb-6 uppercase italic tracking-tighter">
              Electrical Safety First
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Identifying potential hazards early can prevent accidents. Here are common signs your electrical system needs attention.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Flickering Lights", desc: "Could indicate loose wiring or an overloaded circuit. Don't ignore persistent flickering.", severity: "Medium" },
              { title: "Tripping Breakers", desc: "If your fuse box trips frequently, you may have a faulty appliance or overloaded system.", severity: "High" },
              { title: "Burning Smell", desc: "Acrid smells from outlets or switches require immediate professional attention.", severity: "Critical" }
            ].map((tip, i) => (
              <div key={i} className="group bg-secondary/30 p-8 rounded-3xl border border-secondary hover:border-accent/50 transition-all hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <ShieldCheck size={24} />
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase px-3 py-1 rounded-full",
                    tip.severity === "Critical" ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"
                  )}>
                    {tip.severity} Risk
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 uppercase">{tip.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {tip.desc}
                </p>
                <Link href="/safety">
                  <span className="text-xs font-black uppercase tracking-widest text-primary border-b-2 border-accent/20 hover:border-accent transition-colors cursor-pointer pb-1">
                    Read Safety Guide
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROCESS SECTION */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-primary mb-6 uppercase italic tracking-tighter pb-2">
              HOW WE <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-600">WORK</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A simple, honest process built around you, from the moment you reach out to long after the job is done.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[52px] left-[12.5%] w-3/4 h-0.5 bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20 z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "1", title: "Explain", desc: "Tell us what's wrong. By phone, WhatsApp, or online. No jargon needed, just describe the issue.", icon: MessageSquare },
                { step: "2", title: "Diagnose", desc: "Our engineer assesses the issue on-site, identifies the root cause, and gives you a clear, honest quote.", icon: ClipboardCheck },
                { step: "3", title: "Fix", desc: "We carry out the work efficiently and to the highest standard, with minimal disruption to your day.", icon: Hammer },
                { step: "4", title: "Support", desc: "We don't disappear after the job. We're available for aftercare, questions, and priority emergency response.", icon: ShieldCheck }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-primary/10 shadow-lg text-center group hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 mx-auto bg-primary text-white rounded-2xl flex items-center justify-center mb-6 text-2xl font-black shadow-lg group-hover:bg-accent transition-colors relative">
                    {item.step}
                    <div className="absolute -bottom-3 bg-white text-primary text-xs font-bold px-2 py-1 rounded border border-primary/10 shadow-sm">
                      STEP
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-primary mb-3 uppercase tracking-widest mt-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ELECTRIKFIX SECTION */}
      <section className="py-24 bg-secondary/20 relative">
        <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-accent font-black tracking-[0.3em] uppercase text-sm">The ElectrikFix Difference</span>
            <h2 className="text-4xl md:text-5xl font-black text-primary mt-4 mb-4 uppercase italic tracking-tighter pb-2">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-600">Us?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We don't just fix problems. We build lasting trust with every job we take on.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "NICEIC Approved", desc: "Every installation meets Part P and BS 7671 standards. You get a compliance certificate on completion." },
              { icon: Clock, title: "60-Min Response", desc: "For emergencies across London, we aim to have an engineer with you within the hour, day or night." },
              { icon: CheckCircle2, title: "Free Quotes", desc: "No obligation, no call-out charge just for quoting. We give you a clear price before any work begins." },
              { icon: Lock, title: "No Hidden Fees", desc: "The price you're quoted is the price you pay. We're upfront about costs from the very first conversation." },
              { icon: Shield, title: "Fully Insured", desc: "Public liability insurance as standard on every job. Your property and our work are always protected." },
              { icon: ThumbsUp, title: "7+ Years Experience", desc: "Hundreds of completed projects across London: residential, commercial, and emergency callouts." }
            ].map((item, i) => (
              <div key={i} className="group bg-white rounded-3xl p-8 border border-primary/5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                  <item.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-lg font-black text-primary mb-3 uppercase tracking-wide">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* TESTIMONIALS SECTION (Propemedia Style) */}
      <section className="py-40 bg-black overflow-hidden relative border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-sm font-black uppercase tracking-[0.5em] text-accent mb-8">Client Briefings</h2>
            <p className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none text-white">
              WHAT OUR <br /> <span className="text-white/20">CLIENTS SAY.</span>
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Navigation Controls */}
            <div className="absolute top-1/2 -left-4 md:-left-20 -translate-y-1/2 z-20">
              <button
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all group"
              >
                <ArrowRight className="group-hover:scale-110 transition-transform rotate-180" />
              </button>
            </div>
            <div className="absolute top-1/2 -right-4 md:-right-20 -translate-y-1/2 z-20">
              <button
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:border-accent transition-all group"
              >
                <ArrowRight className="group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* Carousel Body */}
            <div className="relative h-[500px] md:h-[450px] flex items-center justify-center">
              {TESTIMONIALS.map((t, idx) => {
                const isActive = idx === currentTestimonialIndex;
                const isPrev = idx === (currentTestimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
                const isNext = idx === (currentTestimonialIndex + 1) % TESTIMONIALS.length;

                let style = "";
                if (isActive) style = "z-10 opacity-100 scale-100 translate-x-0";
                else if (isPrev) style = "z-0 opacity-20 scale-90 -translate-x-1/2 blur-lg pointer-events-none";
                else if (isNext) style = "z-0 opacity-20 scale-90 translate-x-1/2 blur-lg pointer-events-none";
                else style = "opacity-0 scale-50 pointer-events-none";

                return (
                  <div
                    key={t.id}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-[1s] cubic-bezier(0.16, 1, 0.3, 1) p-4 md:p-0 ${style}`}
                    style={{ perspective: '1200px' }}
                  >
                    <div className="bg-white/5 p-8 md:p-20 rounded-[40px] md:rounded-[80px] max-w-3xl w-full border border-white/10 backdrop-blur-md relative overflow-hidden group shadow-2xl text-center">
                      <Quote className="absolute top-4 left-4 md:top-12 md:left-12 text-accent/10 w-16 h-16 md:w-32 md:h-32 -rotate-12 pointer-events-none" />

                      <div className="relative z-10">

                        <p className="text-xl md:text-4xl text-white font-black italic tracking-tight leading-tight mb-8 md:mb-12">
                          "{t.quote}"
                        </p>

                        <div className="pt-8 border-t border-white/5 inline-block mx-auto">
                          <h4 className="text-xl font-bold text-white uppercase italic tracking-tight mb-2">{t.name}</h4>
                          <p className="text-accent text-xs font-black uppercase tracking-[0.4em]">{t.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-4 mt-16">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonialIndex(idx)}
                  className={`h-1 rounded-full transition-all duration-700 ${idx === currentTestimonialIndex ? 'w-20 bg-accent' : 'w-4 bg-white/10'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="container max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-primary uppercase italic tracking-tighter mb-4">Common Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about our services.</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {[
              { q: "Do you offer emergency call-outs?", a: "Yes, we offer a dedicated emergency response service that aims to be with you within 60 minutes for urgent electrical issues." },
              { q: "Are you qualified?", a: "Absolutely. We are NICEIC approved, Part P registered, and hold the latest BS 7671 qualifications." },
              { q: "Do you provide free quotes?", a: "Yes, we offer free, no-obligation quotes for all installation and project work. Contact us to arrange a site visit." },
              { q: "What areas do you cover?", a: "We cover all of Greater London and the Home Counties. Check our coverage map for specific details." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-primary/10 rounded-2xl px-6 bg-secondary/10 data-[state=open]:bg-white data-[state=open]:shadow-lg transition-all duration-300">
                <AccordionTrigger className="text-lg font-bold text-primary hover:text-accent hover:no-underline py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="py-32 bg-white relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[url('/images/pattern-grid.svg')] opacity-5"></div>
        <div className="container relative z-10">
          <h2 className="text-6xl md:text-8xl font-black italic uppercase text-primary tracking-tighter mb-8 leading-[0.8]">
            Ready to <br />
            <span className="text-accent">Power Up?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Join hundreds of satisfied clients who trust Electrikfix for their electrical needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact">
              <Button size="lg" className="h-20 px-12 bg-accent hover:bg-accent/90 text-white text-xl font-black italic uppercase tracking-wider rounded-2xl shadow-2xl transition-transform hover:scale-105">
                Get Started Now
              </Button>
            </Link>
            <Link href="tel:5551234567">
              <Button size="lg" variant="outline" className="h-20 px-12 border-primary/20 hover:bg-primary hover:text-white text-primary text-xl font-black italic uppercase tracking-wider rounded-2xl transition-all">
                Call Us Direct
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
