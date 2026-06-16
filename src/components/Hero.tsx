import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden flex items-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-charcoal/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 text-cream">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.3em] text-gold text-sm mb-4"
        >
          Award-Winning Interior Designers
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold max-w-3xl leading-tight"
        >
          Designing Spaces That Define Your Lifestyle
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-cream/80 text-base sm:text-lg"
        >
          From concept to completion, Lumera Interiors crafts bespoke residential and commercial
          spaces with timeless elegance and meticulous craftsmanship.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-charcoal font-semibold hover:bg-gold-light transition shadow-lg"
          >
            Get Free Consultation <ArrowRight size={18} />
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cream/40 text-cream font-semibold hover:bg-cream/10 transition glass"
          >
            View Portfolio
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 max-w-md gap-6 text-center sm:text-left"
        >
          {[
            ['1200+', 'Projects Delivered'],
            ['15+', 'Years of Excellence'],
            ['98%', 'Client Satisfaction'],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-2xl sm:text-3xl font-bold text-gold">{num}</p>
              <p className="text-xs sm:text-sm text-cream/70">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
