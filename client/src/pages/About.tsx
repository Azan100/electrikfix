import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Award, Users, History, CheckCircle2, Star, Clock } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import { useEffect, useState, useRef } from "react";

// Animated Counter Component
const Counter = ({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
};

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="relative pt-48 pb-32 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90"></div>
        </div>
        <div className="container relative z-10 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-accent"></div>
              <span className="text-sm font-black uppercase tracking-[0.4em] text-accent">Our Story</span>
              <div className="h-px w-12 bg-accent"></div>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-[0.9]">
              Powering <br /> London Since 2020.
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              Electrikfix was founded with a simple mission: to provide Londoners with an electrical service that is reliable, transparent, and technically excellent.
            </p>
          </div>
        </div>
      </section>

      {/* Expanded Content Section */}
      <section className="py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <Reveal className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black italic uppercase text-primary leading-none">
                Modern Standards. <br /> <span className="text-accent">Old School Values.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In an industry where turning up on time can sometimes feel like a bonus, we set out to be different. We built Electrikfix on the principles of punctuality, clear communication, and uncompromising safety standards.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Over the last 5 years, we have grown from a small local service to a city-wide operation, serving thousands of residential and commercial clients. Yet, we still treat every job (whether it's changing a socket or rewiring an office block) with the same level of care and attention to detail.
              </p>
              <div className="pt-8">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider rounded-xl">
                    Work With Us
                  </Button>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={200} className="grid gap-6">
              {[
                { title: "NICEIC Approved", desc: "We are fully accredited, meaning our work is regularly assessed to ensure it meets the highest technical standards." },
                { title: "Transparent Pricing", desc: "No hidden fees. We provide detailed quotes before we start, so you know exactly what you're paying for." },
                { title: "Rapid Response", desc: "With specialists positioned across the capital, we can respond to emergencies faster than most." },
                { title: "Lifetime Guarantee", desc: "We stand by our workmanship. If something isn't right, we'll come back and fix it for free." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-accent/30 transition-colors">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center text-accent shadow-sm">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black italic uppercase text-primary mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-accent mb-6">Core Values</h2>
            <h3 className="text-5xl font-black italic uppercase tracking-tighter text-primary">
              The Electrikfix Standard
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Safety First",
                desc: "We never compromise on safety. Every job is rigorously tested to BS 7671 standards by qualified specialists."
              },
              {
                icon: Award,
                title: "Quality",
                desc: "We use only premium components and materials from trusted brands, ensuring your installation stands the test of time."
              },
              {
                icon: Users,
                title: "Respect",
                desc: "Your property is your sanctuary. We use dust sheets, wear boot covers, and clean up thoroughly after every job."
              }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white p-10 rounded-[32px] shadow-lg border border-white hover:border-accent/20 transition-all group h-full">
                  <div className="w-16 h-16 rounded-2xl bg-secondary group-hover:bg-accent transition-colors flex items-center justify-center mb-8 text-primary group-hover:text-white">
                    <item.icon size={32} />
                  </div>
                  <h4 className="text-2xl font-black italic uppercase text-primary mb-4">{item.title}</h4>
                  <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-primary text-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: "Projects", value: 500, suffix: "+", icon: History },
              { label: "Satisfaction", value: 100, suffix: "%", icon: Star }, // Replaced 12 Engineers
              { label: "Coverage", value: 365, suffix: "d", icon: Clock },
              { label: "Rating", value: 4.9, suffix: "", icon: Award }
            ].map((stat, i) => (
              <div key={i} className="space-y-4 group">
                <div className="w-12 h-12 mx-auto rounded-full bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                  <stat.icon size={24} />
                </div>
                <div className="space-y-2">
                  <div className="text-6xl font-black italic text-accent tabular-nums">
                    {stat.label === "Rating" ? (
                      <span>4.9</span>
                    ) : (
                      <Counter end={stat.value} suffix={stat.suffix} />
                    )}
                  </div>
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
