import { motion } from "framer-motion";
import { Shield, Lock, Eye, FileText, Server, Globe } from "lucide-react";

export default function PrivacyPolicy() {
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
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-600">Policy</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              We are committed to protecting your personal data and respecting your privacy. This policy explains how we collect, use, and safeguard your information.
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
              {['Introduction', 'Data Collection', 'Data Usage', 'Data Security', 'Your Rights', 'Cookies'].map((item) => (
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
            {/* Introduction */}
            <div id="introduction" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Shield size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">1. Introduction</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  ElectrikFix ("we", "our", or "us") operates the website https://electrikfix.firebaseapp.com (the "Service"). 
                  This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
                </p>
                <p>
                  We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. 
                  Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our Terms and Conditions.
                </p>
              </div>
            </div>

            {/* Data Collection */}
            <div id="data-collection" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <FileText size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">2. Information Collection</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>We collect several different types of information for various purposes to provide and improve our Service to you.</p>
                
                <h3 className="text-xl font-bold text-primary mt-8 mb-4">Types of Data Collected</h3>
                
                <h4 className="font-bold text-primary mt-6 mb-2">Personal Data</h4>
                <p>
                  While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). 
                  Personally identifiable information may include, but is not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Email address</li>
                  <li>First name and last name</li>
                  <li>Phone number</li>
                  <li>Address, State, Province, ZIP/Postal code, City</li>
                  <li>Cookies and Usage Data</li>
                </ul>

                <h4 className="font-bold text-primary mt-6 mb-2">Usage Data</h4>
                <p>
                  We may also collect information how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g. IP address), 
                  browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                </p>
              </div>
            </div>

            {/* Data Usage */}
            <div id="data-usage" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Server size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">3. Use of Data</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>ElectrikFix uses the collected data for various purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>To provide and maintain the Service</li>
                  <li>To notify you about changes to our Service</li>
                  <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
                  <li>To provide customer care and support</li>
                  <li>To provide analysis or valuable information so that we can improve the Service</li>
                  <li>To monitor the usage of the Service</li>
                  <li>To detect, prevent and address technical issues</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div id="data-security" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Lock size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">4. Data Security</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. 
                  While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                </p>
                <p className="mt-4">
                  We implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk, including encryption of personal data where appropriate.
                </p>
              </div>
            </div>

            {/* Your Rights */}
            <div id="your-rights" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Eye size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">5. Your Rights (GDPR)</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  If you are a resident of the European Economic Area (EEA), you have certain data protection rights. ElectrikFix aims to take reasonable steps to allow you to correct, amend, delete, or limit the use of your Personal Data.
                </p>
                <p className="mt-4">In certain circumstances, you have the following data protection rights:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>The right to access, update or to delete</strong> the information we have on you.</li>
                  <li><strong>The right of rectification.</strong> You have the right to have your information rectified if that information is inaccurate or incomplete.</li>
                  <li><strong>The right to object.</strong> You have the right to object to our processing of your Personal Data.</li>
                  <li><strong>The right of restriction.</strong> You have the right to request that we restrict the processing of your personal information.</li>
                  <li><strong>The right to data portability.</strong> You have the right to be provided with a copy of the information we have on you in a structured, machine-readable and commonly used format.</li>
                  <li><strong>The right to withdraw consent.</strong> You also have the right to withdraw your consent at any time where ElectrikFix relied on your consent to process your personal information.</li>
                </ul>
              </div>
            </div>

            {/* Cookies */}
            <div id="cookies" className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-accent">
                  <Globe size={24} />
                </div>
                <h2 className="text-3xl font-black text-primary uppercase italic tracking-tight">6. Cookies Policy</h2>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p>
                  We use cookies and similar tracking technologies to track the activity on our Service and hold certain information.
                  Cookies are files with small amount of data which may include an anonymous unique identifier. Cookies are sent to your browser from a website and stored on your device.
                </p>
                <p className="mt-4">
                  You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-primary/5 rounded-[32px] p-8 lg:p-12 mt-12 border border-primary/10">
              <h3 className="text-2xl font-black text-primary uppercase italic tracking-tight mb-4">Questions about our Privacy Policy?</h3>
              <p className="text-muted-foreground mb-8">
                If you have any questions about this Privacy Policy, please contact us by email or phone.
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
