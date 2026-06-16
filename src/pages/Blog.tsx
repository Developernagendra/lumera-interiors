import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight, Compass } from 'lucide-react';
import { blogs } from '../data/blogs.ts';
import SEO from '../components/SEO';

const CATEGORIES = ['All', 'Design Trends', 'Technology', 'Wellness', 'Commercial', 'Tips & Guides'];

export default function Blog() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = 
      blog.title.toLowerCase().includes(search.toLowerCase()) || 
      blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      blog.author.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || blog.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Take the first post as the Featured Article (when no search/category filter is active)
  const isDefaultView = search === '' && activeCategory === 'All';
  const featuredBlog = isDefaultView && blogs.length > 0 ? blogs[0] : null;
  const listBlogs = featuredBlog ? filteredBlogs.slice(1) : filteredBlogs;

  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury relative">
      <SEO 
        title="Journal | Lumera Interiors" 
        description="Insights, trends, and expert advice on luxury interior design and architecture." 
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Design Journal</span>
          <h1 className="section-heading mt-4 mb-6">
            Insights & Design <span className="text-gold italic font-light">Perspectives</span>
          </h1>
          <p className="text-secondary-luxury text-lg leading-relaxed font-light">
            Stay inspired. Read through our curated publications covering modular layouts, luxury materials, wellness architectures, and industry trends.
          </p>
        </motion.div>
      </section>

      {/* Filter and Search controls */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-white dark:bg-[#1C1B1A] p-5 rounded-[24px] border border-gold/10 shadow-sm">
          
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-luxury" size={20} />
            <input
              type="text"
              placeholder="Search articles, categories, or authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-full py-3 pl-12 pr-4 outline-none transition-colors text-sm"
            />
          </div>

          {/* Quick Category Filters */}
          <div className="flex flex-wrap gap-2 items-center justify-end w-full lg:w-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-gold text-[#1C1B1A] shadow-md shadow-gold/20' 
                    : 'bg-charcoal/5 dark:bg-cream/5 hover:bg-gold/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Publication Block (Apple-style cover card) */}
      {featuredBlog && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="group grid lg:grid-cols-12 gap-8 items-stretch rounded-[32px] bg-white dark:bg-[#1C1B1A] border border-gold/10 overflow-hidden hover:shadow-xl hover:border-gold/30 transition-all duration-500"
          >
            {/* Featured Image */}
            <div className="lg:col-span-7 relative h-72 lg:h-full overflow-hidden min-h-[350px]">
              <img 
                src={featuredBlog.coverImage} 
                alt={featuredBlog.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-[1.5s]" 
              />
              <div className="absolute top-5 left-5">
                <span className="px-3.5 py-1.5 bg-gold text-[#1C1B1A] text-[9px] font-bold uppercase tracking-wider rounded-full shadow-md">
                  Featured Article
                </span>
              </div>
            </div>

            {/* Featured Text */}
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-[10px] uppercase font-bold text-gold tracking-widest mb-6">
                  <span>{featuredBlog.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                  <span className="flex items-center gap-1"><Clock size={12} /> {featuredBlog.readingTime}</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-primary-luxury group-hover:text-gold transition-colors leading-tight">
                  <Link to={`/blog/${featuredBlog.slug}`}>{featuredBlog.title}</Link>
                </h2>
                
                <p className="text-[#475569] dark:text-[#CBD5E1] text-sm leading-relaxed mb-8 font-light">
                  {featuredBlog.excerpt}
                </p>
              </div>

              {/* Footer specs */}
              <div className="pt-8 border-t border-gold/5 flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center font-bold text-xs">
                    {featuredBlog.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-primary-luxury">{featuredBlog.author}</h4>
                    <p className="text-[9px] text-muted-luxury font-semibold mt-0.5">{new Date(featuredBlog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>

                <Link 
                  to={`/blog/${featuredBlog.slug}`}
                  className="button-premium inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gold/10 text-gold text-xs font-bold hover:bg-gold hover:text-[#1C1B1A] transition-all"
                >
                  <span>Read Story</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Grid List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {listBlogs.map((blog, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i % 3 * 0.15 }}
                key={blog._id}
                className="group flex flex-col bg-white dark:bg-[#1C1B1A] rounded-[28px] border border-gold/10 overflow-hidden hover:shadow-xl hover:border-gold/30 transition-all duration-500 justify-between"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-gold/5">
                    <img 
                      src={blog.coverImage} 
                      alt={blog.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]" 
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/95 dark:bg-charcoal/95 backdrop-blur-md text-[#1C1B1A] dark:text-cream text-[9px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {blog.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-8">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-gold uppercase tracking-widest mb-4">
                      <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                      <span className="flex items-center gap-1"><Clock size={12} /> {blog.readingTime}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold mb-3 text-primary-luxury group-hover:text-gold transition-colors line-clamp-2 leading-tight">
                      <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                    </h3>

                    <p className="text-[#475569] dark:text-[#CBD5E1] text-xs leading-relaxed font-light mb-6 line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-8 pb-8 pt-6 border-t border-gold/5 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gold/15 text-gold flex items-center justify-center font-bold text-[10px]">
                      {blog.author.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-primary-luxury">By {blog.author}</span>
                  </div>
                  <Link 
                    to={`/blog/${blog.slug}`} 
                    className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-[#1C1B1A] transition-colors"
                  >
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search results */}
        {listBlogs.length === 0 && !featuredBlog && (
          <div className="text-center py-28 text-[#475569] dark:text-[#CBD5E1]">
            <Compass size={48} className="mx-auto mb-4 opacity-30 animate-spin-slow" />
            <h3 className="text-xl font-bold text-primary-luxury">No articles discovered</h3>
            <p className="mt-2 text-sm">Refine your search or categories to explore other stories.</p>
            <button 
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="button-premium mt-8 px-8 py-3 rounded-full bg-gold text-[#1C1B1A] font-bold hover:bg-gold-light hover:shadow-lg transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
