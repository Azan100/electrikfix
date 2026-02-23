import { Reveal } from "@/components/Reveal";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background pt-48 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Reveal>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight uppercase">
            Privacy <span className="text-accent">Policy</span>
          </h1>
          <p className="text-muted-foreground mb-12 text-lg">
            Last Updated: {new Date().toLocaleDateString()}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">1. Introduction</h2>
              <p className="text-muted-foreground">
                Electrikfix Ltd ("we", "our", "us") respects your privacy and is committed to protecting your personal data. 
                This privacy policy will inform you as to how we look after your personal data when you visit our website 
                (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">2. The Data We Collect</h2>
              <p className="text-muted-foreground mb-4">
                We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong className="text-foreground">Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                <li><strong className="text-foreground">Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                <li><strong className="text-foreground">Usage Data:</strong> includes information about how you use our website and services.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">3. How We Use Your Data</h2>
              <p className="text-muted-foreground mb-4">
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                <li>Where we need to comply with a legal or regulatory obligation.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">4. Data Security</h2>
              <p className="text-muted-foreground">
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold uppercase mb-4">5. Contact Details</h2>
              <p className="text-muted-foreground">
                If you have any questions about this privacy policy or our privacy practices, please contact us at:
                <br /><br />
                <strong className="text-foreground">Email:</strong> service@electrikfix.co.uk<br />
                <strong className="text-foreground">Address:</strong> Electrikfix Ltd, London, United Kingdom
              </p>
            </section>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
