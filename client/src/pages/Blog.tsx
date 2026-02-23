import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";

import { BLOG_POSTS } from "@/lib/blogData";

export default function Blog() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/90"></div>
        </div>
        <div className="container relative z-10 text-white">
          <div className="max-w-4xl animate-fade-in">
            <div className="flex items-center gap-4 mb-6">
               <div className="h-px w-12 bg-accent"></div>
               <span className="text-sm font-black uppercase tracking-[0.4em] text-accent">Insights</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-[0.9]">
              News & <br/> Articles.
            </h1>
            <p className="text-xl text-white/70 leading-relaxed border-l-4 border-accent pl-8 max-w-2xl">
              Expert advice, industry updates, and technical guides from London's leading electrical specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.1}>
                <Link href={`/blog/${post.id}`}>
                  <div className="group h-full bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:border-accent/20 transition-all duration-500 flex flex-col cursor-pointer">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider text-primary shadow-lg">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground mb-4 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-accent" />
                        {post.date}
                      </div>

                    </div>

                    <h3 className="text-2xl font-black italic uppercase text-primary mb-4 leading-tight group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-8 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto">
                      <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-wider text-primary group-hover:text-accent transition-colors">
                        Read Article <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
