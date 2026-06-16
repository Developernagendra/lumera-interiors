import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Star, 
  Quote, 
  Check, 
  X, 
  Award, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  CalendarCheck,
  Home as HomeIcon,
  Layers,
  Sofa,
  Briefcase,
  Hammer,
  Compass
} from 'lucide-react';
import { services } from '../data/services.ts';
import { projects } from '../data/projects.ts';
import { testimonials } from '../data/testimonials.ts';
import SEO from '../components/SEO';

// Custom Counter Component for Premium Stats
function Counter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef} className="font-display text-5xl md:text-6xl font-bold bg-gradient-to-r from-gold via-gold-light to-gold-dark bg-clip-text text-transparent">
      {count}
      {suffix}
    </span>
  );
}

// Framer Motion Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const iconMapping: { [key: string]: any } = {
  Home: HomeIcon,
  ChefHat: Layers,
  BedDouble: Layers,
  Sofa: Sofa,
  Briefcase: Briefcase,
  Castle: Award,
  Maximize: Compass,
  Hammer: Hammer,
  Armchair: Sofa,
  Building: Award,
};

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonialCount = testimonials.length;

  // Parallax Scroll logic for Hero background image
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 800], ['0%', '15%']);

  // Auto-slide testimonials every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonialCount);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonialCount]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const featuredServices = services.slice(0, 6);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonialCount) % testimonialCount);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialCount);
  };

  // Helper to format budget in Indian style (Lakhs/Crores)
  const formatBudget = (value?: number) => {
    if (!value) return '';
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(value / 100000).toFixed(0)} Lakhs`;
  };

  return (
    <div className="w-full bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury overflow-hidden relative min-h-screen">
      <SEO 
        title="Lumera Interiors | Luxury Residential & Commercial Design" 
        description="Award-winning interior design agency specializing in bespoke luxury homes, modern modular kitchens, and premium commercial spaces." 
      />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center z-10 px-6 lg:px-12 pt-28 pb-20 text-center overflow-hidden bg-[#1C1B1A]">
        
        {/* Parallax Background Visual Container */}
        <motion.div 
          style={{ y: yBg }} 
          className="absolute inset-0 z-0 overflow-hidden"
        >
          {/* Dark Overlay (Readable Text contrast protection) */}
          <div 
            className="absolute inset-0 z-10 opacity-100" 
            style={{ background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4))' }}
          />
          {/* Subtle noise texture */}
          <div className="absolute inset-0 bg-noise opacity-[0.025] z-15 pointer-events-none" />
          
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80" 
            alt="Bespoke Luxury Interior" 
            className="w-full h-full object-cover scale-[1.05] origin-center"
          />
        </motion.div>

        {/* Centered Content Container */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-20 w-full max-w-[850px] flex flex-col items-center text-center justify-center mt-6"
        >
          {/* Main Heading */}
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-[2.8rem] md:text-[clamp(3rem,8vw,5.5rem)] font-extrabold tracking-tight leading-[0.95] mb-6 text-white !text-white"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', letterSpacing: '-0.04em', color: '#FFFFFF' }}
          >
            Design Spaces That <br className="hidden md:inline" />
            Inspire <span className="italic font-light bg-gradient-to-r from-[#D4AF37] to-[#F5D27A] bg-clip-text text-transparent" style={{ WebkitTextFillColor: 'transparent' }}>Luxury</span> Living
          </motion.h1>

          {/* Trust Badge Pill */}
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 text-white backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wide shadow-lg mb-8"
            style={{ background: 'rgba(255, 255, 255, 0.1)' }}
          >
            <span className="text-[#D4AF37]">★★★★★</span>
            <span>Trusted by 10+ Homeowners Across India</span>
          </motion.div>

          {/* Subheading (Premium Readable text style) */}
          <motion.p 
            variants={fadeInUp}
            className="text-[rgba(255,255,255,0.9)] text-lg sm:text-[1.25rem] leading-[1.8] max-w-[650px] mx-auto mb-10 font-light"
          >
            Crafting sophisticated interiors that blend elegance, functionality, and timeless design.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <Link 
              to="/portfolio" 
              className="button-premium group w-full sm:w-auto px-8 py-4 rounded-full text-[#1C1B1A] font-bold text-center transition-all duration-300 shadow-lg shadow-gold/20 flex items-center justify-center gap-2 hover:-translate-y-[3px]"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #E8C76A)' }}
            >
              <span>View Portfolio</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/book-consultation" 
              className="button-premium w-full sm:w-auto px-8 py-4 rounded-full text-white font-bold text-center border border-white/20 transition-all duration-300 hover:-translate-y-[3px]"
              style={{ background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(20px)' }}
            >
              Book Consultation
            </Link>
          </motion.div>

          {/* Floating Stats Glass Grid */}
          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mt-16 z-20"
          >
            <div 
              className="glass p-5 rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(20px)' }}
            >
              <p className="font-display text-3xl font-extrabold text-[#D4AF37]">10+</p>
              <p className="text-xs text-white/70 uppercase tracking-widest font-semibold mt-1">Projects</p>
            </div>
            <div 
              className="glass p-5 rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(20px)' }}
            >
              <p className="font-display text-3xl font-extrabold text-[#D4AF37]">98%</p>
              <p className="text-xs text-white/70 uppercase tracking-widest font-semibold mt-1">Satisfaction</p>
            </div>
            <div 
              className="glass p-5 rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(20px)' }}
            >
              <p className="font-display text-3xl font-extrabold text-[#D4AF37]">1+</p>
              <p className="text-xs text-white/70 uppercase tracking-widest font-semibold mt-1">Years Experience</p>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* TRUSTED BRANDS SECTION */}
      <section className="py-16 border-y border-gold/15 bg-white/40 dark:bg-charcoal/20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-center text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-muted-luxury mb-10">
            Trusted by Luxury Builders & Architecture Partners
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center">
            {['LODHA', 'GODREJ PROPERTIES', 'DLF', 'PRESTIGE', 'OBEROI REALTY'].map((brand, i) => (
              <motion.div 
                key={brand}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex justify-center"
              >
                <span className="font-display font-bold text-lg md:text-xl text-charcoal/40 dark:text-cream/40 tracking-wider hover:text-gold dark:hover:text-gold hover:scale-105 transition-all duration-300 cursor-default uppercase">
                  {brand}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Our Expertise</span>
            <h2 className="section-heading mt-4 mb-6">Bespoke Design Services</h2>
            <p className="text-muted-luxury font-light">
              Tailored interior solutions combining high aesthetics and maximum functionality for elite residential and commercial spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, i) => {
              const ServiceIcon = iconMapping[service.iconName || 'Home'] || HomeIcon;
              return (
                <motion.div
                  key={service._id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInUp}
                  className="group relative p-8 md:p-10 rounded-[28px] bg-white dark:bg-[#1C1B1A]/80 border border-gold/10 hover:border-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,106,0.1)] transition-all duration-500 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon Box */}
                    <div className="w-14 h-14 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-500">
                      <ServiceIcon size={26} />
                    </div>
                    {/* Title & Description */}
                    <h3 className="font-display text-2xl font-bold mb-4 text-primary-luxury group-hover:text-gold transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-luxury text-sm leading-relaxed mb-8 font-light">
                      {service.description}
                    </p>
                  </div>
                  
                  {/* Link CTA */}
                  <Link 
                    to={`/services`} 
                    className="text-gold font-bold text-sm inline-flex items-center gap-2 group/link w-fit"
                  >
                    <span className="button-premium">Explore Service</span>
                    <ArrowRight size={16} className="group-hover/link:translate-x-1.5 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Link 
              to="/services" 
              className="button-premium inline-flex px-8 py-4 rounded-full border border-charcoal/20 dark:border-cream/20 font-bold hover:bg-charcoal hover:text-white dark:hover:bg-white dark:hover:text-charcoal transition-all duration-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS (LUXURY PORTFOLIO MASONRY) */}
      <section className="py-28 bg-white/30 dark:bg-charcoal/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
            <div>
              <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Portfolio Showcase</span>
              <h2 className="section-heading mt-4">Featured Projects</h2>
            </div>
            <Link 
              to="/portfolio" 
              className="text-gold font-bold text-sm inline-flex items-center gap-2 hover:underline group/portfolio"
            >
              <span className="button-premium">View All Masterpieces</span>
              <ArrowRight size={16} className="group-hover/portfolio:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Masonry Grid */}
          <div className="grid md:grid-cols-2 gap-10">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className={`group relative overflow-hidden rounded-[32px] shadow-lg aspect-[4/3] cursor-pointer border border-gold/10 ${
                  i === 1 || i === 2 ? 'md:translate-y-6' : ''
                }`}
              >
                {/* Image */}
                <img 
                  src={project.images[0]} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" 
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-80" />
                
                {/* Overlay Details */}
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3.5 py-1 bg-gold text-[#1C1B1A] text-[9px] font-bold uppercase tracking-wider rounded-full">
                      {project.style}
                    </span>
                    <span className="px-3.5 py-1 bg-white/10 text-white text-[9px] font-bold uppercase tracking-wider rounded-full backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
                    {project.title}
                  </h3>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-white/15 text-xs text-white/70">
                    <div>
                      <p className="uppercase text-[9px] tracking-widest text-gold font-bold">Location</p>
                      <p className="font-semibold text-white mt-0.5">{project.location}</p>
                    </div>
                    {project.budget && (
                      <div className="text-right">
                        <p className="uppercase text-[9px] tracking-widest text-gold font-bold">Budget</p>
                        <p className="font-semibold text-white mt-0.5">{formatBudget(project.budget)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="h-12" /> {/* Spacing offset for translated columns */}

        </div>
      </section>

      {/* WHY CHOOSE US (COMPARISON) */}
      <section className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Standard of Excellence</span>
            <h2 className="section-heading mt-4">Why Choose Us</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto items-stretch">
            
            {/* The Others Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 md:p-10 rounded-[32px] bg-white dark:bg-[#1C1B1A]/40 border border-charcoal/10 dark:border-white/5 shadow-sm relative flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-bold mb-8 text-secondary-luxury flex items-center gap-3">
                  <span>Other Design Studios</span>
                </h3>
                
                <ul className="space-y-6">
                  {[
                    'Generic designs and template-based layouts',
                    'Delayed execution and extended construction timelines',
                    'Hidden fees and unpredictable budget escalations',
                    'Subcontracted, unmonitored local craftsmanship',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                        <X size={14} className="stroke-[3]" />
                      </div>
                      <span className="text-sm text-muted-luxury font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-charcoal/10 dark:border-white/10 mt-12 text-center text-xs text-muted-luxury font-semibold tracking-wider">
                COMMON RISKS & COMPROMISES
              </div>
            </motion.div>

            {/* Our Studio Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 md:p-10 rounded-[32px] bg-white dark:bg-[#1C1B1A] border-2 border-gold shadow-[0_20px_50px_rgba(201,168,106,0.15)] relative flex flex-col justify-between"
            >
              {/* Glow badge overlay */}
              <div className="absolute top-[-16px] right-8 px-4 py-1 bg-gold text-[#1C1B1A] rounded-full text-[10px] font-bold uppercase tracking-widest shadow-md">
                Recommended Choice
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold mb-8 text-primary-luxury flex items-center gap-3">
                  <span className="bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">Lumera Interior Studio</span>
                </h3>
                
                <ul className="space-y-6">
                  {[
                    'Bespoke, custom designs tailored to your lifestyle',
                    'Strict milestone compliance & guaranteed on-time execution',
                    '100% transparent pricing with detailed bills of materials',
                    'In-house master craftsmen & premium imported materials',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-green-500/10 text-green-500 dark:text-green-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                      <span className="text-sm font-semibold text-primary-luxury">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-gold/20 mt-12 text-center text-xs text-gold font-bold tracking-widest uppercase">
                PEACE OF MIND GUARANTEED
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 bg-[#1C1B1A] text-cream relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            
            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm">
              <Counter end={10} suffix="+" />
              <p className="text-xs md:text-sm uppercase tracking-widest text-gold/85 font-semibold mt-4">Projects Delivered</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm">
              <Counter end={5} suffix="+" />
              <p className="text-xs md:text-sm uppercase tracking-widest text-gold/85 font-semibold mt-4">Expert Designers</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm">
              <Counter end={1} suffix="+" />
              <p className="text-xs md:text-sm uppercase tracking-widest text-gold/85 font-semibold mt-4">Years Experience</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-sm">
              <Counter end={98} suffix="%" />
              <p className="text-xs md:text-sm uppercase tracking-widest text-gold/85 font-semibold mt-4">Client Satisfaction</p>
            </div>

          </div>

        </div>
      </section>

      {/* DESIGN PROCESS TIMELINE */}
      <section className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-24">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Step-by-Step</span>
            <h2 className="section-heading mt-4">Our Design Process</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-8 relative">
            {/* Connection Line on large screens */}
            <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-gold/5 via-gold/40 to-gold/5" />
            
            {[
              { num: '01', title: 'Consultation', desc: 'Understanding your functional needs, lifestyle preferences, and design vision.' },
              { num: '02', title: 'Planning', desc: 'Crafting layout options, mood boards, and photorealistic 3D visualizations.' },
              { num: '03', title: 'Design', desc: 'Detailed selections of premium materials, custom fittings, and bespoke finishes.' },
              { num: '04', title: 'Execution', desc: 'Strict supervision of civil, fabrication, and custom joinery manufacturing tasks.' },
              { num: '05', title: 'Handover', desc: 'Deep cleaning check, final design styling accessories, and grand walkthrough.' }
            ].map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative flex flex-col items-center md:items-start text-center md:text-left group"
              >
                {/* Step Circle */}
                <div className="w-[120px] h-[120px] rounded-full bg-white dark:bg-[#1C1B1A] border-2 border-gold/30 hover:border-gold flex items-center justify-center font-display text-3xl font-light text-gold mb-8 shadow-md group-hover:scale-105 group-hover:shadow-[0_10px_30px_rgba(201,168,106,0.15)] transition-all duration-300 shrink-0">
                  {step.num}
                </div>
                
                {/* Step text */}
                <h3 className="font-display text-xl font-bold mb-3 text-primary-luxury">
                  {step.title}
                </h3>
                <p className="text-muted-luxury text-sm leading-relaxed font-light">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="py-28 bg-white/30 dark:bg-charcoal/20 relative z-10 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Endorsements</span>
            <h2 className="section-heading mt-4">Testimonials</h2>
          </div>

          <div className="relative min-h-[380px] flex items-center justify-center">
            
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, idx) => {
                if (idx !== activeTestimonial) return null;
                return (
                  <motion.div 
                    key={testimonial._id}
                    initial={{ opacity: 0, scale: 0.98, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.98, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="w-full glass p-8 md:p-12 rounded-[32px] border border-gold/15 shadow-glass flex flex-col justify-between relative backdrop-blur-md"
                  >
                    <Quote size={80} className="text-gold/10 absolute top-6 right-8 pointer-events-none" />
                    
                    <div>
                      {/* Rating */}
                      <div className="flex gap-1 text-gold mb-8">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={18} fill="currentColor" />
                        ))}
                      </div>
                      
                      {/* Review Text */}
                      <p className="text-primary-luxury text-lg md:text-2xl leading-relaxed mb-10 font-light italic">
                        "{testimonial.message}"
                      </p>
                    </div>

                    {/* Author Profile */}
                    <div className="flex items-center justify-between border-t border-gold/10 pt-6">
                      <div className="flex items-center gap-4">
                        {testimonial.image && (
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name} 
                            className="w-14 h-14 rounded-full object-cover border border-gold/20"
                          />
                        )}
                        <div>
                          <h4 className="font-bold text-base text-primary-luxury">{testimonial.name}</h4>
                          <p className="text-xs text-muted-luxury uppercase tracking-wider font-semibold mt-0.5">{testimonial.role}</p>
                        </div>
                      </div>

                      {/* Direction controls */}
                      <div className="flex gap-3">
                        <button 
                          onClick={handlePrevTestimonial}
                          className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button 
                          onClick={handleNextTestimonial}
                          className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeTestimonial ? 'w-8 bg-gold' : 'w-2.5 bg-gold/30'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-32 relative overflow-hidden z-10 border-t border-gold/20">
        <div className="absolute inset-0 bg-[#1C1B1A] z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover opacity-10" 
            alt="Luxury Interior Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-cream">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Ready To Transform Your Space?
            </h2>
            
            {/* Subheading (Premium Copy) */}
            <p className="text-base sm:text-lg text-[rgba(255,255,255,0.9)] mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Connect with Luméra Interiors today and bring your dream home to life with premium interior design solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link 
                to="/book-consultation" 
                className="button-premium w-full sm:w-auto px-8 py-4 rounded-full bg-gold text-[#1C1B1A] font-bold text-base hover:bg-white hover:text-charcoal transition-all duration-300 shadow-lg shadow-gold/20 inline-flex items-center justify-center gap-2"
              >
                <CalendarCheck size={20} />
                <span>Book Free Consultation</span>
              </Link>
              <a 
                href="https://wa.me/918603129409?text=Hello%20Lum%C3%A9ra%20Interiors%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20for%20my%20interior%20design%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="button-premium w-full sm:w-auto px-8 py-4 rounded-full border border-cream/20 text-cream font-bold text-base hover:bg-white/10 transition-all duration-300 backdrop-blur-sm inline-flex items-center justify-center gap-2"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
