import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, MapPin, Maximize2, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.ts';
import SEO from '../components/SEO';

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Luxury', 'Kitchen', 'Bedroom', 'Living Room', 'Office'];
const STYLES = ['All', 'Modern', 'Scandinavian', 'Minimalist', 'Luxury', 'Industrial', 'Contemporary', 'Traditional', 'Bohemian'];

export default function Portfolio() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStyle, setActiveStyle] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) || project.location.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesStyle = activeStyle === 'All' || project.style === activeStyle;
    return matchesSearch && matchesCategory && matchesStyle;
  });

  // Aspect ratio mapping for Masonry grid look
  const getAspectClass = (index: number) => {
    const remainder = index % 3;
    if (remainder === 0) return 'aspect-[3/4]'; // Tall portrait
    if (remainder === 1) return 'aspect-[4/3]'; // Wide landscape
    return 'aspect-square'; // Square
  };

  const formatBudget = (value?: number) => {
    if (!value) return '₹15 Lakhs';
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(value / 100000).toFixed(0)} Lakhs`;
  };

  const getMockArea = (pid: string) => {
    const numeric = parseInt(pid.replace(/\D/g, '')) || 3;
    const area = (numeric * 450) % 2500 + 1200;
    return `${area.toLocaleString('en-IN')} sq ft`;
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury">
      <SEO title="Portfolio | Lumera Interiors" description="Explore our extensive portfolio of luxury residential and commercial interior design projects." />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
          <span className="text-gold font-bold tracking-widest uppercase text-xs">Our Work</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight">
            A Masterclass in <span className="text-gold italic font-light">Aesthetics</span>
          </h1>
          <p className="text-charcoal/70 dark:text-cream/70 text-lg leading-relaxed">
            Browse through our curated collection of award-winning interior transformations.
          </p>
        </motion.div>
      </section>

      {/* Controls */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-cream/30 dark:bg-charcoal/30 p-4 rounded-2xl border border-gold/10">

          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-cream/40" size={20} />
            <input
              type="text"
              placeholder="Search projects or locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-charcoal border border-gold/10 rounded-full py-3 pl-12 pr-4 outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center justify-center gap-2 w-full py-3 bg-white dark:bg-charcoal border border-gold/10 rounded-full font-bold"
          >
            <Filter size={18} /> Filters
          </button>

          {/* Desktop Filters */}
          <div className="hidden md:flex gap-2 flex-wrap justify-end">
            {CATEGORIES.slice(0, 5).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === cat ? 'bg-charcoal text-cream dark:bg-cream dark:text-charcoal shadow-lg' : 'bg-white dark:bg-charcoal border border-gold/10 hover:border-gold/50'
                  }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-5 py-2.5 rounded-full bg-gold/10 text-gold border border-gold/20 font-bold hover:bg-gold hover:text-white transition-all flex items-center gap-2"
            >
              <Filter size={16} /> More
            </button>
          </div>
        </div>

        {/* Expanded Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-4"
            >
              <div className="p-6 bg-white dark:bg-charcoal border border-gold/10 rounded-2xl grid md:grid-cols-2 gap-8 relative">
                <button onClick={() => setShowFilters(false)} className="absolute top-4 right-4 p-2 text-charcoal/40 hover:text-charcoal dark:text-cream/40 dark:hover:text-cream">
                  <X size={20} />
                </button>
                <div>
                  <h4 className="font-bold mb-3 text-sm tracking-wider uppercase text-[#64748B]">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat ? 'bg-gold text-white shadow-md' : 'bg-charcoal/5 dark:bg-cream/5 hover:bg-charcoal/10'
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold mb-3 text-sm tracking-wider uppercase text-[#64748B]">Design Style</h4>
                  <div className="flex flex-wrap gap-2">
                    {STYLES.map(style => (
                      <button
                        key={style}
                        onClick={() => setActiveStyle(style)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeStyle === style ? 'bg-gold text-white shadow-md' : 'bg-charcoal/5 dark:bg-cream/5 hover:bg-charcoal/10'
                          }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => {
              const aspectClass = getAspectClass(i);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={project._id}
                  className="break-inside-avoid mb-8"
                >
                  <Link
                    to={`/portfolio/${project._id}`}
                    className={`group relative block overflow-hidden rounded-3xl cursor-pointer border border-gold/10 bg-white dark:bg-[#1C1B1A] ${aspectClass}`}
                  >
                    {/* Image */}
                    <img 
                      src={project.images[0]} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                    {/* Top Badges */}
                    <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10">
                      <span className="px-3 py-1 bg-charcoal/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider rounded-full border border-white/10">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 bg-gold/90 text-charcoal text-[10px] font-bold uppercase tracking-wider rounded-full shadow-md">
                        {project.style}
                      </span>
                    </div>

                    {/* Bottom Metadata Info - Slides up on Hover */}
                    <div className="absolute inset-x-0 bottom-0 p-6 z-10 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-display text-2xl font-bold text-white mb-2 line-clamp-1">{project.title}</h3>
                      
                      {/* Specs Row */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/80 text-[11px] font-light mt-1 border-t border-white/10 pt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="flex items-center gap-1">
                          <MapPin size={11} className="text-gold" />
                          {project.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize2 size={11} className="text-gold" />
                          {getMockArea(project._id)}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign size={11} className="text-gold" />
                          {formatBudget(project.budget)}
                        </span>
                      </div>

                      {/* View Details Anchor */}
                      <div className="flex items-center justify-between mt-3 text-gold text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                        <span>VIEW DESIGN BRIEF</span>
                        <span className="text-lg">&rarr;</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 text-charcoal/50 dark:text-cream/50">
            <Filter size={48} className="mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold">No projects found</h3>
            <p className="mt-2">Try adjusting your search or filters.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('All'); setActiveStyle('All'); }}
              className="mt-6 px-6 py-2 rounded-full bg-charcoal text-cream font-bold hover:bg-gold transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
