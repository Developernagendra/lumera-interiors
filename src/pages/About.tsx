import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Target,
  Compass,
  Award,
  Clock,
  Smile,
  Briefcase
} from 'lucide-react';
import SEO from '../components/SEO';

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easeProgress = progress * (2 - progress);
        const currentCount = Math.floor(easeProgress * end);
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl font-bold text-gold">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury">
      <SEO title="About Us | Lumera Interiors" description="Discover the story behind Lumera Interiors, our mission, vision, and the award-winning team designing luxury spaces." />

      {/* Our Story (Split storytelling layout) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 mb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">The Brand Journey</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6 leading-tight">
              Crafting Spaces That Tell <span className="text-gold italic font-light">Your</span> Story.
            </h1>
            <div className="space-y-6 text-secondary-luxury text-base leading-relaxed font-light">
              <p>
                Based in Darbhanga, Bihar, Lumera Interiors began as a boutique design atelier, fueled by the desire to elevate standard interior design into an immersive art form. Serving residential and commercial interior design clients across Bihar and India, founders Aisha Mehta and Karan Singh envisioned a practice where luxury isn't simply a collection of expensive brands, but a customized narrative built on structural harmony and bespoke design.
              </p>
              <p>
                Over the last 15 years, we have transitioned from a localized studio into one of India's leading luxury design practices. Today, with a talented team of architects, workspace planners, and interior stylists, we manage projects from conceptual drafts to structural handover.
              </p>
              <p>
                Our philosophy remains unchanged: every space should evoke emotion, provide utility, and represent the unique personality and aspirations of our clients.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Visual Gold frame borders */}
            <div className="absolute -inset-4 border border-gold/20 rounded-[32px] pointer-events-none transform translate-x-2 translate-y-2" />
            <div className="overflow-hidden rounded-[32px] aspect-[4/3] shadow-xl border border-gold/10">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Interior Living Room by Luméra"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section (Luxury Cards) */}
      <section className="bg-[#1C1B1A] text-cream py-24 mb-28 relative overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-8 lg:gap-12 relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-sm relative"
          >
            <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6">
              <Target size={24} />
            </div>
            <span className="text-gold font-bold tracking-widest uppercase text-xs">The Drive</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mt-2 mb-4 text-white">Our Mission</h2>
            <p className="text-cream/80 leading-relaxed font-light text-sm sm:text-base">
              To democratize luxury by bringing world-class interior architecture and bespoke styling to modern homes and commercial spaces, delivering zero-stress turnkey solutions with unparalleled craftsmanship.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 md:p-10 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-sm relative"
          >
            <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold flex items-center justify-center mb-6">
              <Compass size={24} />
            </div>
            <span className="text-gold font-bold tracking-widest uppercase text-xs">The Vision</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mt-2 mb-4 text-white">Our Vision</h2>
            <p className="text-cream/80 leading-relaxed font-light text-sm sm:text-base">
              To become the global benchmark for sustainable, technology-integrated luxury interiors, creating environments that enhance human well-being, optimize productivity, and stand the test of time.
            </p>
          </motion.div>

        </div>
      </section>

      {/* Why Choose Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-28">
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Our Strengths</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-4">Why Choose Luméra</h2>
          <p className="text-muted-luxury max-w-2xl mx-auto text-sm sm:text-base font-light">
            We merge luxury aesthetics with flawless delivery systems, guaranteeing peace of mind and world-class design quality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Briefcase,
              title: '10+ Projects Completed',
              desc: 'From high-end residential penthouses to elite corporate workspaces, our extensive portfolio shows diverse design expertise.'
            },
            {
              icon: Smile,
              title: '98% Client Satisfaction',
              desc: 'Client relationships are at the heart of our firm. We maintain a near-perfect satisfaction score across projects.'
            },
            {
              icon: Clock,
              title: '1+ Years Experience',
              desc: 'Fifteen years of refining custom layouts, importing materials, and collaborating with top architectural minds.'
            },
            {
              icon: Award,
              title: 'Award-Winning Design Studio',
              desc: 'Acknowledged by leading publications and design authorities for excellence in luxury residential & commercial space planning.'
            }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="p-8 rounded-3xl bg-white dark:bg-[#1C1B1A] border border-gold/10 hover:border-gold/30 hover:shadow-[0_20px_50px_rgba(201,168,106,0.06)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-primary-luxury mb-3">{item.title}</h3>
                  <p className="text-secondary-luxury text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Stats Section with counters */}
      <section className="bg-gradient-to-b from-[#1C1B1A] to-[#0F172A] text-cream py-20 mb-28 relative overflow-hidden border-y border-gold/10">
        <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div>
            <Counter value={10} suffix="+" />
            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-2">Projects Delivered</p>
          </div>
          <div>
            <Counter value={1} suffix="+" />
            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-2">Years Experience</p>
          </div>
          <div>
            <Counter value={98} suffix="%" />
            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-2">Happy Clients</p>
          </div>
          <div>
            <Counter value={1} suffix="+" />
            <p className="text-[10px] uppercase tracking-widest text-gold font-bold mt-2">Design Awards</p>
          </div>
        </div>
      </section>

    </div>
  );
}
