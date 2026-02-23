import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ShieldAlert, HelpCircle, Lightbulb, Phone, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="relative pt-40 pb-20 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90"></div>
        </div>
        <div className="container relative z-10 text-white">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent"></div>
              <span className="text-sm font-black uppercase tracking-[0.4em] text-accent">Support Center</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-[0.9]">
              Help & <br /> Advice.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed border-l-4 border-accent pl-8">
              Expert electrical advice, safety tips, and answers to common questions. We're here to help you stay safe and informed.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16">

            {/* Left Column: Contact Form & FAQs */}
            <div className="lg:col-span-7 space-y-20">

              {/* Contact Form */}
              <Reveal>
                <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                      <Mail size={24} />
                    </div>
                    <h2 className="text-3xl font-black italic uppercase text-primary">Get a Quote</h2>
                  </div>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Name</label>
                        <input type="text" className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-accent focus:ring-0 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Your Name" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Phone</label>
                        <input type="tel" className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-accent focus:ring-0 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Phone Number" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Email</label>
                      <input type="email" className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-accent focus:ring-0 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Email Address" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Service Type</label>
                      <select className="w-full h-12 rounded-xl border border-gray-200 px-4 focus:border-accent focus:ring-0 outline-none transition-all bg-gray-50 focus:bg-white">
                        <option value="">Select a Service</option>
                        <option value="electrical_systems">Electrical Systems</option>
                        <option value="access_control">Access Control Systems</option>
                        <option value="security_systems">Security Systems</option>
                        <option value="networking">Networking & Connectivity</option>
                        <option value="fault_finding">Fault Finding</option>
                        <option value="satellite_aerial">Satellite & Aerial Solutions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                      <textarea className="w-full h-32 rounded-xl border border-gray-200 p-4 focus:border-accent focus:ring-0 outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="Describe your project..."></textarea>
                    </div>

                    <Button className="w-full h-14 bg-accent hover:bg-accent/90 text-white font-black uppercase tracking-wider rounded-xl text-lg shadow-lg shadow-accent/20 transition-all hover:-translate-y-1">
                      Send Request
                    </Button>
                  </form>
                </div>
              </Reveal>

              {/* FAQs */}
              <Reveal delay={200}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <HelpCircle size={24} />
                  </div>
                  <h2 className="text-3xl font-black italic uppercase text-primary">Common Questions</h2>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { q: "What areas do you cover?", a: "Throughout London and surrounding areas, including Northolt, Ealing, Harrow, Greenford, and UB postcodes." },
                    { q: "Can you provide a quote before starting any work?", a: "Yes, we provide transparent, upfront quotes tailored to your specific needs with no hidden costs." },
                    { q: "How quickly can you respond to emergencies?", a: "We offer 24/7 services and aim to reach you within an hour for emergency call-outs, subject to availability." },
                    { q: "What payment options do you offer?", a: "We accept cash, bank transfers, debit/credit cards, and online payments." },
                    { q: "How do I book a service?", a: "You can contact our 24/7 dedicated phone line or use our online contact form to get a free quote." }
                  ].map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border border-gray-100 rounded-2xl px-6 bg-gray-50 data-[state=open]:bg-white data-[state=open]:shadow-lg data-[state=open]:border-accent/20 transition-all">
                      <AccordionTrigger className="text-lg font-bold text-primary hover:text-accent hover:no-underline py-6 text-left">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>

              {/* Safety Tips */}
              <Reveal delay={200}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                    <ShieldAlert size={24} />
                  </div>
                  <h2 className="text-3xl font-black italic uppercase text-primary">Safety Essentials</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-red-50 p-8 rounded-[32px] border border-red-100">
                    <h3 className="text-xl font-black uppercase text-red-900 mb-4">Warning Signs</h3>
                    <ul className="space-y-3">
                      {["Burning smell from sockets", "Flickering lights", "Sparks when plugging in", "Warm switches or outlets", "Buzzing sounds from fuse box"].map((sign, i) => (
                        <li key={i} className="flex items-start gap-3 text-red-800/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0"></span>
                          {sign}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-green-50 p-8 rounded-[32px] border border-green-100">
                    <h3 className="text-xl font-black uppercase text-green-900 mb-4">Maintenance Tips</h3>
                    <ul className="space-y-3">
                      {["Test smoke alarms weekly", "Don't overload extension leads", "Keep water away from electrics", "Unplug unused appliances", "Visual check of cables yearly"].map((tip, i) => (
                        <li key={i} className="flex items-start gap-3 text-green-800/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0"></span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Contact Info & CTA */}
            <div className="lg:col-span-5 space-y-10">
              <Reveal delay={300} className="bg-primary text-white p-10 rounded-[40px] shadow-2xl sticky top-32">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">Direct Contact</span>
                </div>

                <h3 className="text-3xl font-black italic uppercase mb-2">Still need help?</h3>
                <p className="text-white/60 mb-10">We are ready to assist you with any electrical query or project.</p>

                <div className="space-y-8 mb-10">
                  <a href="tel:07511388892" className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-1">Call Our Priority Line</span>
                      <span className="text-2xl font-black italic">07511 388892</span>
                    </div>
                  </a>

                  <a href="mailto:info@electrikfix.com" className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-1">Email Us</span>
                      <span className="text-xl font-bold">info@electrikfix.com</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-1">Areas Covered</span>
                      <span className="text-lg font-bold block mb-1">UB1–UB11 Postcodes</span>
                      <span className="text-sm text-white/80">Ealing, Hounslow, Southall, Hayes, Harlington, Northolt, Greenford, Uxbridge, Harrow & more.</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-14 bg-white text-primary hover:bg-accent hover:text-white font-black uppercase tracking-wider rounded-xl text-lg transition-all" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  Fill Out Form
                </Button>
              </Reveal>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
