import { Reveal } from "@/components/Reveal";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background pt-48 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Reveal>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight uppercase">
            Terms & <span className="text-accent">Conditions</span>
          </h1>
          <p className="text-muted-foreground mb-12 text-lg">
            Last Updated: {new Date().toLocaleDateString()}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground">
                These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Electrikfix Ltd ("we", "us", or "our"), concerning your access to and use of the electrikfix.co.uk website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">2. Service Appointments</h2>
              <p className="text-muted-foreground mb-4">
                When booking a service with Electrikfix:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>We aim to arrive within the scheduled time window, but traffic and unforeseen job complications may cause delays.</li>
                <li>Cancellations must be made at least 24 hours in advance to avoid a cancellation fee.</li>
                <li>We reserve the right to refuse work if the environment is deemed unsafe or hazardous.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">3. Payment Terms</h2>
              <p className="text-muted-foreground mb-4">
                Payment is due upon completion of the work unless otherwise agreed in writing. We accept major credit cards, debit cards, and bank transfers.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Deposits may be required for large projects or material procurement.</li>
                <li>Late payments may incur interest charges in accordance with the Late Payment of Commercial Debts (Interest) Act 1998.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">4. Warranties & Guarantees</h2>
              <p className="text-muted-foreground">
                We guarantee our workmanship for a period of 12 months from the date of completion. This guarantee covers defects in installation but does not cover material failure (covered by manufacturer warranty) or damage caused by misuse, negligence, or external factors.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">5. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the Site or our services, even if we have been advised of the possibility of such damages.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">6. Contact Us</h2>
              <p className="text-muted-foreground">
                To resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                <br /><br />
                <strong className="text-foreground">Email:</strong> service@electrikfix.co.uk<br />
                <strong className="text-foreground">Phone:</strong> 020 7123 4567
              </p>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
