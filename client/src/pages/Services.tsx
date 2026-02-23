import { ArrowRight, Home, Building2, Lock, Zap, Flame, Wrench, CheckCircle2, ShieldCheck, Signal, Activity, Phone } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";

const SERVICE_CATEGORIES = [
  {
    title: "Electrical Systems",
    icon: Home,
    description: "Comprehensive electrical installation services tailored to residential properties.",
    cta: "Book an Electrician",
    href: "/contact",
    services: [
      { name: "Wiring & Re-wiring", desc: "Expert assessment and replacement of outdated or faulty wiring.", image: "/images/services/residential-rewiring-v2.jpg" },
      { name: "Additional Sockets", desc: "Installation of extra plug sockets for enhanced convenience and safety.", image: "/images/services/residential-sockets-v2.jpg" },
      { name: "Compliance Testing", desc: "Thorough testing to ensure your property meets all safety regulations.", image: "/images/services/residential-eicr-v2.jpg" }
    ]
  },
  {
    title: "Access Control Systems",
    icon: Lock,
    description: "Enhance your property's security and convenience with our access control solutions.",
    cta: "Get a Security Quote",
    href: "/contact",
    services: [
      { name: "Door Entry Systems", desc: "Secure and manageable entry solutions for residential blocks and offices.", image: "/images/services/video-door.jpg" },
      { name: "Keyless Access", desc: "Keyless entry systems including fobs, smart cards, and coded keypads.", image: "/images/services/access-control.jpg" },
      { name: "Custom Security Systems", desc: "Bespoke access control integrated seamlessly with your existing security measures.", image: "/images/services/smart-alarm.jpg" }
    ]
  },
  {
    title: "Security Systems",
    icon: ShieldCheck,
    description: "Protect your home with our advanced security system solutions.",
    cta: "Protect Your Property",
    href: "/contact",
    services: [
      { name: "CCTV Installation", desc: "HD and 4K cameras with remote viewing capabilities for peace of mind.", image: "/images/services/cctv.jpg" },
      { name: "Intruder Alarms", desc: "Smart alarm systems providing instant notifications to your devices.", image: "/images/services/smart-alarm.jpg" },
      { name: "Fire Alarm Systems", desc: "Interlinked smoke and heat detection networks to protect life and property.", image: "/images/services/fire-panel.jpg" }
    ]
  },
  {
    title: "Networking & Connectivity",
    icon: Zap,
    description: "Stay connected with our cutting-edge connectivity solutions.",
    cta: "Improve Your Connection",
    href: "/contact",
    services: [
      { name: "Structured Data Cabling", desc: "Structured data cabling solutions for high-speed and stable connectivity.", image: "/images/services/commercial-data-v2.jpg" },
      { name: "Wi-Fi Installations", desc: "Wi-Fi access point installations to eliminate dead zones in your property.", image: "/images/services/networking.jpg" },
      { name: "IPTV Systems", desc: "Professional distribution of media throughout your commercial or residential space.", image: "/images/services/data-cabling.jpg" }
    ]
  },
  {
    title: "Fault Finding",
    icon: Wrench,
    description: "Our fault finding services ensure the safety and longevity of your electrical systems.",
    cta: "Report a Fault",
    href: "/contact",
    services: [
      { name: "Electrical Diagnostics", desc: "Expert troubleshooting to quickly locate hidden faults and issues.", image: "/images/services/fault-finding.jpg" },
      { name: "Safe & Immediate Repairs", desc: "Fast, safe fixes for dangerous wiring and faulty components.", image: "/images/services/emergency-repair.jpg" },
      { name: "Preventative Maintenance", desc: "Ongoing checks to prevent electrical failures and extend system life.", image: "/images/services/safety-inspection.jpg" }
    ]
  },
  {
    title: "Satellite & Aerial Solutions",
    icon: Signal,
    description: "Enjoy uninterrupted entertainment with our professional installation services.",
    cta: "Book an Installation",
    href: "/contact",
    services: [
      { name: "Satellite Installation", desc: "Precision alignment and secure mounting for optimal satellite reception.", image: "/images/services/satellite.jpg" },
      { name: "TV Aerial Installation", desc: "High-gain TV aerials installed to ensure crystal clear broadcast signals.", image: "/images/services/led-lighting.jpg" },
      { name: "Signal Distribution", desc: "Amplifiers and distribution systems to deliver perfect reception to every room.", image: "/images/services/remote-monitoring.jpg" }
    ]
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background pt-48 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight uppercase">
              Our <span className="text-accent">Services</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive electrical solutions for every sector. From minor repairs to major installations, we deliver excellence and safety in every project.
            </p>
          </Reveal>
        </div>

        {/* Categories */}
        <div className="space-y-32">
          {SERVICE_CATEGORIES.map((category, idx) => (
            <div key={idx} id={category.title.toLowerCase().replace(/\s+/g, '-')} className="scroll-mt-32">
              <Reveal>
                {/* Category header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 border-b border-white/10 pb-6 sticky top-24 bg-background/95 backdrop-blur z-10 py-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 shrink-0">
                      <category.icon className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold uppercase tracking-wide">{category.title}</h2>
                      <p className="text-muted-foreground mt-1">{category.description}</p>
                    </div>
                  </div>
                  <Link href={category.href}>
                    <button className="shrink-0 inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-accent/90 transition-colors">
                      {category.cta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, sIdx) => (
                  <Reveal key={sIdx} delay={sIdx * 0.1}>
                    <div className="group relative h-full bg-card/30 border-2 border-white/5 rounded-2xl overflow-hidden hover:border-accent hover:shadow-[0_0_0_2px_theme(colors.accent/30)] transition-all duration-300 flex flex-col cursor-pointer">
                      {/* Image */}
                      <div className="aspect-video w-full overflow-hidden bg-slate-900">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 relative flex flex-col flex-grow">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                          {service.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
                          {service.desc}
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                          <div className="flex items-center text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0 duration-300">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            NICEIC Approved
                          </div>
                          <Link href={category.href}>
                            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-accent transition-colors">
                              Get a Quote <ArrowRight className="w-3 h-3" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-32 text-center">
          <Reveal>
            <div className="bg-accent/10 border border-accent/20 rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

              <h2 className="text-3xl md:text-4xl font-bold mb-6 uppercase tracking-tight relative z-10">
                Need a Custom Solution?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 relative z-10">
                Don't see exactly what you're looking for? We handle bespoke projects of all sizes. Contact us to discuss your specific requirements.
              </p>
              <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/contact">
                  <button className="bg-accent text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-accent/90 transition-colors inline-flex items-center gap-2">
                    Get a Free Quote <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="tel:5551234567">
                  <button className="border-2 border-accent/30 text-accent px-8 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-accent/10 transition-colors inline-flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Call Us Now
                  </button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
