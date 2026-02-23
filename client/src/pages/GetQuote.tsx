import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Phone, CheckCircle2, Zap, Clock, Calculator, FileText, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Link } from "wouter";

export default function GetQuote() {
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
               <span className="text-sm font-black uppercase tracking-[0.4em] text-accent">Free Estimate</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-[0.9]">
              Get A <br/> Quote.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed border-l-4 border-accent pl-8 max-w-2xl">
              Tell us about your project. We offer competitive pricing, transparent quotes, and no hidden fees. From small repairs to major installations, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="container">
           <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: FileText, title: "1. Request", desc: "Fill out the form below with your project details." },
                { icon: Calculator, title: "2. Estimate", desc: "We review your needs and provide a clear, fixed-price quote." },
                { icon: Clock, title: "3. Schedule", desc: "Pick a time that works for you, and we get to work." }
              ].map((step, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center p-6">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-gray-200 shadow-lg text-accent flex items-center justify-center mb-6">
                      <step.icon size={32} />
                    </div>
                    <h3 className="text-xl font-black uppercase italic text-primary mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
           </div>
        </div>
      </section>

      {/* Quote Content */}
      <section className="py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-20">
            {/* Quote Form */}
            <Reveal className="bg-white p-8 md:p-12 rounded-[40px] border border-gray-100 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
              <h2 className="text-3xl font-black italic uppercase text-primary mb-2">Project Details</h2>
              <p className="text-muted-foreground mb-8">Please provide as much detail as possible so we can give you an accurate estimate.</p>
              
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your request! We will provide a quote shortly.");
              }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Full Name *</label>
                    <Input placeholder="John Doe" className="bg-gray-50 border-gray-200 h-14 rounded-xl focus:ring-accent focus:border-accent" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Phone Number *</label>
                    <Input placeholder="07700 900000" className="bg-gray-50 border-gray-200 h-14 rounded-xl focus:ring-accent focus:border-accent" required />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Email Address *</label>
                    <Input placeholder="john@example.com" type="email" className="bg-gray-50 border-gray-200 h-14 rounded-xl focus:ring-accent focus:border-accent" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Postcode *</label>
                    <Input placeholder="SW1A 1AA" className="bg-gray-50 border-gray-200 h-14 rounded-xl focus:ring-accent focus:border-accent" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Service Type</label>
                  <select className="w-full bg-gray-50 border border-gray-200 h-14 rounded-xl px-4 text-sm focus:ring-accent focus:border-accent outline-none">
                    <option>Residential Wiring & Repairs</option>
                    <option>Commercial Installation</option>
                    <option>Emergency Repair (Urgent)</option>
                    <option>Smart Home / Automation</option>
                    <option>EICR / Safety Inspection</option>
                    <option>EV Charger Installation</option>
                    <option>Lighting Upgrade</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Project Description</label>
                  <Textarea placeholder="Describe your electrical needs, property type, and any specific requirements..." className="bg-gray-50 border-gray-200 min-h-[150px] rounded-xl p-4 focus:ring-accent focus:border-accent" />
                </div>

                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-900 text-sm">
                   <div className="mt-0.5"><CheckCircle2 size={16} /></div>
                   <p>By submitting this form, you agree to our <Link href="/privacy"><span className="underline cursor-pointer font-bold">Privacy Policy</span></Link>. We never share your data.</p>
                </div>

                <Button size="lg" className="w-full h-16 bg-accent hover:bg-accent/90 text-white font-black italic uppercase tracking-wider rounded-xl text-lg shadow-xl shadow-accent/20 transition-all hover:scale-[1.02]">
                  Request Free Quote <Send className="ml-3 w-5 h-5" />
                </Button>
              </form>
            </Reveal>

            {/* Value Props & Contact */}
            <div className="space-y-12">
              <Reveal delay={0.2}>
                <h3 className="text-2xl font-black italic uppercase text-primary mb-8">Why Choose Electrikfix?</h3>
                <div className="space-y-8">
                  {[
                    { title: "Transparent Pricing", desc: "No hidden fees or surprise charges. You'll know exactly what you're paying for upfront." },
                    { title: "NICEIC Approved", desc: "Fully certified and insured electricians ensuring the highest safety standards for every job." },
                    { title: "Rapid Response", desc: "We prioritize emergency calls and aim to be on-site within 60 minutes for urgent issues." },
                    { title: "Workmanship Guarantee", desc: "All our installations come with a 12-month workmanship warranty for your peace of mind." }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-6 group">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-primary uppercase mb-1">{item.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                 <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-lg relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-6">
                       <div className="flex gap-1 text-orange-400">
                          {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                       </div>
                       <span className="text-sm font-bold text-muted-foreground">Trusted by 500+ Clients</span>
                    </div>
                    <p className="text-lg font-medium text-primary italic mb-6">
                       "Electrikfix responded immediately to our power outage. Professional, polite, and fixed the issue in under an hour. Highly recommended!"
                    </p>
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                       <div>
                          <div className="font-bold text-primary text-sm">Sarah Jenkins</div>
                          <div className="text-xs text-muted-foreground">Residential Client, Kensington</div>
                       </div>
                    </div>
                 </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="bg-primary p-10 rounded-[32px] text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                     <Zap size={150} />
                  </div>
                  <div className="relative z-10">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-black uppercase tracking-widest mb-4 border border-red-500/30">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Emergency
                     </div>
                     <h4 className="text-2xl font-black italic uppercase mb-4">Need Immediate Help?</h4>
                     <p className="text-white/70 mb-8 max-w-md">For urgent electrical issues, skip the form and call our priority emergency line directly.</p>
                     <a href="tel:07511388892" className="flex items-center gap-4 text-3xl md:text-4xl font-black italic text-accent hover:text-white transition-colors">
                       <Phone className="fill-current w-8 h-8 md:w-10 md:h-10" /> 07511 388892
                     </a>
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
