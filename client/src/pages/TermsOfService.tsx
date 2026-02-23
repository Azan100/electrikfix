import { motion } from "framer-motion";
import { Gavel, Scale, AlertTriangle, FileCheck, ShieldAlert, CreditCard } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <section className="relative px-6 lg:px-12 mb-20">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-accent"></div>
              <span className="text-accent font-black uppercase tracking-widest text-sm">Legal Documentation</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-primary mb-8 tracking-tight uppercase italic leading-none">
              Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-600">Service</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              Please read these Terms and Conditions carefully before using the ElectrikFix website and services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-40 space-y-2">
              <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-4">Contents</p>
              {['Agreement', 'Services', 'Payments', 'Cancellations', 'Liability', 'Governing Law'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="block text-sm font-bold text-primary/60 hover:text-accent transition-colors py-2 border-l-2 border-transparent hover:border-accent pl-4"
                >
                  {item}
                </a>
              ))}
              <div className="pt-8 mt-8 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">Last Updated</p>
                <p className="font-bold text-primary">January 29, 2026</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-16">
            {/* Agreement */}
            <div id="agreement" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <FileCheck size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">1. Agreement to Terms</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and ElectrikFix ("we," "us" or "our"), 
                  concerning your access to and use of the https://electrikfix.firebaseapp.com website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
                </p>
                <p>
                  You agree that by accessing the Site, you have read, understood, and agree to be bound by all of these Terms of Service. 
                  If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the Site and you must discontinue use immediately.
                </p>
              </div>
            </div>

            {/* Services */}
            <div id="services" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Gavel size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">2. Electrical Services</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  All electrical work is carried out by qualified electricians in accordance with the latest BS 7671 IET Wiring Regulations. 
                  We reserve the right to refuse to undertake work that we consider unsafe or in violation of relevant regulations.
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Estimates:</strong> Estimates are valid for 30 days from the date of issue.</li>
                  <li><strong>Access:</strong> The client must ensure clear access to the work area. Any delay caused by lack of access may incur additional charges.</li>
                  <li><strong>Materials:</strong> All materials supplied remain the property of ElectrikFix until paid for in full.</li>
                </ul>
              </div>
            </div>

            {/* Payments */}
            <div id="payments" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <CreditCard size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">3. Payment Terms</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  Payment is due upon completion of the work unless otherwise agreed in writing. For larger projects, we may require a deposit before work commences.
                </p>
                <p className="mt-4">
                  We accept payment by bank transfer, debit/credit card, or cash. Late payments may incur interest charges at the statutory rate.
                </p>
              </div>
            </div>

            {/* Cancellations */}
            <div id="cancellations" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <AlertTriangle size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">4. Cancellations</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  If you need to cancel or reschedule an appointment, please provide at least 24 hours' notice. 
                  Cancellations made with less than 24 hours' notice may be subject to a cancellation fee.
                </p>
              </div>
            </div>

            {/* Liability */}
            <div id="liability" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <ShieldAlert size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">5. Limitation of Liability</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  ElectrikFix maintains public liability insurance. However, we shall not be liable for any indirect or consequential loss or damage arising out of or in connection with the services provided.
                </p>
                <p className="mt-4">
                  Nothing in these terms shall limit or exclude our liability for death or personal injury caused by our negligence, or for fraud or fraudulent misrepresentation.
                </p>
              </div>
            </div>

            {/* Governing Law */}
            <div id="governing-law" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Scale size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">6. Governing Law</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  These Terms shall be governed and construed in accordance with the laws of the United Kingdom, without regard to its conflict of law provisions.
                </p>
                <p className="mt-4">
                  Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. 
                  If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-primary/5 rounded-[32px] p-8 lg:p-12 mt-12 border border-primary/10">
              <h3 className="text-2xl font-black text-primary uppercase italic tracking-tight mb-4">Questions about our Terms?</h3>
              <p className="text-muted-foreground mb-8">
                If you have any questions about these Terms of Service, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="mailto:info@electrikfix.co.uk" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors">
                  info@electrikfix.co.uk
                </a>
                <a href="tel:+447511388892" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white border border-primary/10 text-primary font-bold hover:bg-secondary/50 transition-colors">
                  +44 7511 388892
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
