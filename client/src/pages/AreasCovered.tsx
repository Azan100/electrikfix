import { MapPin, ArrowRight, ShieldCheck, Navigation, Clock, Zap, Phone } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import { MapView } from "@/components/Map";

const AREAS = [
  {
    region: "West London (Priority Area)",
    description: "Our core rapid-response zone. Fleet dispatched from Ealing base for < 60 Min emergencies.",
    boroughs: ["Ealing", "Acton", "Hammersmith", "Fulham", "Chiswick", "Paddington", "Notting Hill", "Shepherd's Bush", "Hounslow", "Isleworth", "Hayes", "Uxbridge"],
    postcodes: ["W1-W14", "UB1-UB11", "TW3-TW7"]
  },
  {
    region: "North West London (Priority Area)",
    description: "Our secondary rapid-response zone. Dedicated engineers stationed for urgent callouts.",
    boroughs: ["Wembley", "Harrow", "Ruislip", "Pinner", "Stanmore", "Edgware", "Hendon", "Willesden", "Kilburn", "Hampstead", "St John's Wood"],
    postcodes: ["NW1-NW11", "HA1-HA9"]
  },
  {
    region: "Central & East London",
    description: "Standard scheduled and same-day electrical services for the city and eastward.",
    boroughs: ["Westminster", "Kensington & Chelsea", "Camden", "Islington", "City of London", "Hackney", "Tower Hamlets"],
    postcodes: ["WC1-WC2", "EC1-EC4", "E1-E14"]
  },
  {
    region: "South & North London",
    description: "Scheduled coverage for North London hubs and our network south of the river.",
    boroughs: ["Barnet", "Haringey", "Enfield", "Wandsworth", "Lambeth", "Southwark", "Merton", "Greenwich"],
    postcodes: ["N1-N22", "SW1-SW20", "SE1-SE28"]
  }
];

export default function AreasCovered() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="relative pt-48 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90"></div>
        </div>
        <div className="container relative z-10 text-white">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent"></div>
              <span className="text-sm font-black uppercase tracking-[0.4em] text-accent">Service Areas</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-[0.9]">
              London Wide <br /> Coverage.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed border-l-4 border-accent pl-8 max-w-2xl">
              From the heart of the City to the M25 corridor, Electrikfix provides rapid, reliable electrical services. Our strategically positioned fleet ensures we're never far away.
            </p>
          </div>
        </div>
      </section>

      {/* Response Times Grid */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "West & NW London", time: "Within 60 Mins", desc: "Rapid emergency response for Priority Zones." },
              { icon: Clock, title: "Greater London", time: "Same Day", desc: "Standard coverage for all other London boroughs." },
              { icon: ShieldCheck, title: "Home Counties", time: "Scheduled", desc: "Scheduled appointments and major project works." }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase italic text-primary mb-1">{item.title}</h3>
                    <div className="text-accent font-bold mb-2">{item.time}</div>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Coverage Section */}
      <section className="py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Areas List */}
            <div className="space-y-12">
              <Reveal>
                <h2 className="text-4xl font-black italic uppercase text-primary mb-6">Detailed Coverage Zones</h2>
                <p className="text-muted-foreground text-lg mb-10">
                  We operate a zone-based dispatch system. By staying local to assigned boroughs, we reduce travel time and carbon emissions while increasing availability for our clients.
                </p>
              </Reveal>

              <div className="space-y-8">
                {AREAS.map((area, idx) => (
                  <Reveal key={idx} delay={idx * 0.1}>
                    <div className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-accent/30 hover:shadow-xl transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-primary text-white group-hover:bg-accent transition-colors flex items-center justify-center shrink-0 shadow-lg">
                          {area.region.includes("Priority") ? <Zap size={32} /> : <MapPin size={32} />}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-3xl font-black uppercase italic text-primary">{area.region.split(' (')[0]}</h3>
                            {area.region.includes("Priority") && (
                              <span className="px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-widest rounded-full">Priority Zone</span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{area.description}</p>
                        </div>
                      </div>

                      <div className="space-y-6 pt-6 border-t border-gray-100">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-3 flex items-center gap-2">
                            <Navigation size={12} className="text-accent" /> Key Boroughs
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {area.boroughs.map((b, i) => (
                              <span key={i} className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-primary/70 group-hover:border-accent/20 transition-colors">
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-3 flex items-center gap-2">
                            <MapPin size={12} className="text-accent" /> Postcode Areas
                          </span>
                          <p className="font-mono text-sm text-accent font-bold bg-accent/5 p-3 rounded-lg inline-block">
                            {area.postcodes.join(", ")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Map Visualization */}
            <div className="lg:sticky lg:top-32 h-fit space-y-8">
              <Reveal delay={0.2}>
                <div className="bg-primary rounded-[40px] p-3 shadow-2xl overflow-hidden relative min-h-[700px] flex flex-col border border-primary/50">
                  {/* Map Container - Replaced with Static Image Placeholder */}
                  <div className="flex-1 rounded-[32px] overflow-hidden relative bg-slate-950 min-h-[600px] flex items-center justify-center">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.02)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
                    <div className="relative z-10 text-center p-8">
                      <h3 className="text-3xl font-black uppercase italic text-white mb-4">Serving All London Boroughs</h3>
                      <p className="text-white/80 max-w-md mx-auto">
                        From Central London to the Home Counties, we are ready to deploy.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="bg-accent text-white rounded-3xl p-10 flex flex-col items-center text-center shadow-xl shadow-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('/images/pattern-grid.svg')] opacity-10"></div>
                  <div className="relative z-10">
                    <h4 className="text-3xl font-black italic uppercase mb-4">Outside The M25?</h4>
                    <p className="text-white/80 mb-8 max-w-md mx-auto">
                      We regularly undertake large-scale commercial projects and smart home installations across the Home Counties (Surrey, Kent, Essex, Hertfordshire).
                    </p>
                    <Link href="/contact">
                      <button className="bg-white text-accent px-8 py-4 rounded-xl font-black uppercase tracking-wider hover:scale-105 transition-transform shadow-lg flex items-center gap-2 mx-auto">
                        <Phone size={18} /> Contact for Quote
                      </button>
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
