import { useRoute, Link } from "wouter";
import { BLOG_POSTS } from "@/lib/blogData";
import { ArrowLeft, Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:id");
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!match || !params) return <NotFound />;

  const post = BLOG_POSTS.find(p => p.id === parseInt(params.id));

  if (!post) return <NotFound />;

  // Find next post for navigation
  const nextPost = BLOG_POSTS.find(p => p.id === post.id + 1) || BLOG_POSTS[0];

  const featuredServices = [
    {
      title: "Residential",
      subtitle: "Complete Home Wiring",
      image: "/images/service-card-residential.jpg",
      link: "/services/residential"
    },
    {
      title: "Commercial",
      subtitle: "Office & Industrial",
      image: "/images/service-card-commercial.jpg",
      link: "/services/commercial"
    },
    {
      title: "Emergency",
      subtitle: "Priority Rapid Response",
      image: "/images/service-card-emergency.jpg",
      link: "/services/emergency"
    },
    {
      title: "Smart Home",
      subtitle: "Automation & Control",
      image: "/images/service-card-smart-home.jpg",
      link: "/services/smart-home"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5 }}
        style={{ scaleX: 0 }} // This would ideally be connected to scroll progress
      />

      {/* Hero Section - Magazine Style */}
      <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/90"></div>
        </div>
        
        <div className="container relative z-10 h-full flex flex-col justify-end pb-24 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-5xl mx-auto w-full"
          >
            <Link href="/blog">
              <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/70 hover:text-accent transition-colors mb-8 cursor-pointer group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
                Back to Magazine
              </div>
            </Link>
            
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className="px-4 py-1.5 bg-accent text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg shadow-accent/20">
                {post.category}
              </span>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white/80">
                <Calendar size={14} className="text-accent" /> {post.date}
              </span>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white/80">
                <Clock size={14} className="text-accent" /> 5 Min Read
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black italic uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-2xl">
              {post.title}
            </h1>

            {/* Author section removed as requested */}
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <article className="py-24 relative">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto bg-white">
            {/* Excerpt/Lead */}
            <div className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed mb-16 border-l-4 border-accent pl-8 italic">
              "{post.excerpt}"
            </div>

            {/* Main Content */}
            <div 
              className="prose prose-lg md:prose-xl prose-slate max-w-none 
              prose-headings:font-black prose-headings:uppercase prose-headings:italic prose-headings:tracking-tight prose-headings:text-primary
              prose-p:text-slate-600 prose-p:leading-relaxed prose-p:font-medium
              prose-li:text-slate-600 prose-li:marker:text-accent
              prose-strong:text-primary prose-strong:font-black
              prose-blockquote:border-l-accent prose-blockquote:bg-gray-50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic
              prose-img:rounded-3xl prose-img:shadow-2xl prose-img:my-12
              [&_.lead]:text-xl [&_.lead]:font-semibold [&_.lead]:text-slate-700 [&_.lead]:mb-12"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
            {/* Explore Services Section */}
            <div className="mt-24 mb-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-grow bg-gray-200"></div>
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-accent">Explore Our Services</h3>
                <div className="h-px flex-grow bg-gray-200"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {featuredServices.map((service) => (
                  <Link key={service.title} href={service.link}>
                    <div className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                        <span className="text-xs font-bold uppercase tracking-widest text-accent mb-1 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          {service.subtitle}
                        </span>
                        <h4 className="text-xl font-black italic uppercase text-white leading-none group-hover:-translate-y-1 transition-transform duration-300">
                          {service.title}
                        </h4>
                        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Navigation to Next Post */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
               <Link href="/blog">
                  <div className="group p-6 rounded-2xl border border-gray-200 hover:border-accent/30 hover:bg-accent/5 transition-all cursor-pointer flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                        <ArrowLeft size={18} />
                     </div>
                     <div className="flex flex-col">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Return</span>
                        <span className="font-black italic uppercase text-primary">All Articles</span>
                     </div>
                  </div>
               </Link>
               <Link href={`/blog/${nextPost.id}`}>
                  <div className="group p-6 rounded-2xl border border-gray-200 hover:border-accent/30 hover:bg-accent/5 transition-all cursor-pointer flex items-center justify-end gap-4 text-right">
                     <div className="flex flex-col">
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Read Next</span>
                        <span className="font-black italic uppercase text-primary line-clamp-1">{nextPost.title}</span>
                     </div>
                     <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors shrink-0">
                        <ChevronRight size={18} />
                     </div>
                  </div>
               </Link>
            </div>
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern-grid.png')] opacity-5"></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white mb-8 tracking-tighter">
            Need an Expert <span className="text-accent">Opinion?</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 font-medium">
            We are ready to help with your project. From simple safety checks to complex smart home installations.
          </p>
          <Link href="/contact">
            <Button className="bg-accent hover:bg-accent/90 text-white font-black italic rounded-xl px-10 py-8 text-xl shadow-2xl shadow-accent/20 transition-transform hover:scale-105">
              BOOK A CONSULTATION
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
