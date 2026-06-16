import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Home, ChefHat, BedDouble, Sofa, Briefcase, Castle, Maximize, Hammer, Armchair, Building } from 'lucide-react';
import { services } from '../data/services.ts';
import SEO from '../components/SEO';

const serviceImages: Record<string, string> = {
  's1': 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
  's2': 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
  's3': 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
  's4': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  's5': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  's6': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
  's7': 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
  's8': 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
  's9': 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
  's10': 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80'
};

export default function Services() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury">
      <SEO title="Our Services | Lumera Interiors" description="Explore our bespoke luxury interior design services, from modular kitchens to complete turnkey villa renovations." />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto">
          <span className="text-gold font-bold tracking-widest uppercase text-xs">Our Expertise</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight">
            Comprehensive <span className="text-gold italic font-light">Design</span> Solutions
          </h1>
          <p className="text-secondary-luxury text-lg leading-relaxed font-light">
            From conceptualization to the final styling touch, we offer a full spectrum of interior design services tailored for luxury residential and commercial spaces.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const iconMap: Record<string, any> = { Home, ChefHat, BedDouble, Sofa, Briefcase, Castle, Maximize, Hammer, Armchair, Building };
            const IconComponent = iconMap[service.iconName || 'Home'] || CheckCircle;

            const isFeatured = service._id === 's1' || service._id === 's6';
            const colSpanClass = isFeatured ? 'md:col-span-2' : '';
            const serviceImg = serviceImages[service._id] || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80';

            return (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={colSpanClass}
              >
                {isFeatured ? (
                  <Link
                    to={`/services/${service.slug}`}
                    className="block h-full group rounded-3xl bg-white dark:bg-[#1C1B1A] border border-gold/10 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 overflow-hidden"
                  >
                    <div className="flex flex-col md:flex-row h-full">
                      {/* Left content */}
                      <div className="flex-1 p-8 flex flex-col justify-between relative">
                        <div>
                          <div className="w-14 h-14 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-white transition-all duration-500 shadow-inner">
                            <IconComponent size={24} />
                          </div>

                          <span className="inline-block px-3 py-1 bg-charcoal/5 dark:bg-cream/5 text-xs font-bold uppercase tracking-wider rounded-full mb-4 text-muted-luxury group-hover:text-gold transition-colors">
                            {service.category} • {service.timeline}
                          </span>

                          <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                          <p className="text-secondary-luxury mb-6 leading-relaxed text-sm">
                            {service.description}
                          </p>

                          {/* Service features checklist */}
                          <ul className="grid grid-cols-2 gap-2 mb-8 text-xs font-light text-secondary-luxury">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <CheckCircle size={12} className="text-gold shrink-0" />
                                <span className="truncate">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-6 border-t border-gold/10 flex items-center justify-between mt-auto">
                          <span className="text-sm font-semibold opacity-70">
                            Starts at ₹{service.estimatedCostMin >= 1000000 ? `${(service.estimatedCostMin / 10000000).toFixed(1)} Cr` : `${(service.estimatedCostMin / 100000).toFixed(0)} Lakhs`}
                          </span>
                          <span className="text-gold font-bold text-sm flex items-center gap-2">
                            Request Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>

                      {/* Right image */}
                      <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative border-t md:border-t-0 md:border-l border-gold/10">
                        <img 
                          src={serviceImg} 
                          alt={service.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-charcoal/40 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  </Link>
                ) : (
                  <Link
                    to={`/services/${service.slug}`}
                    className="block h-full group rounded-3xl bg-white dark:bg-[#1C1B1A] border border-gold/10 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 overflow-hidden"
                  >
                    {/* Top image */}
                    <div className="h-48 overflow-hidden relative border-b border-gold/10">
                      <img 
                        src={serviceImg} 
                        alt={service.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent pointer-events-none" />
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col justify-between h-[calc(100%-12rem)] relative">
                      <div>
                        <div className="w-12 h-12 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-5 group-hover:bg-gold group-hover:text-white transition-all duration-500 shadow-inner">
                          <IconComponent size={20} />
                        </div>

                        <span className="inline-block px-2.5 py-0.5 bg-charcoal/5 dark:bg-cream/5 text-[10px] font-bold uppercase tracking-wider rounded-full mb-3 text-muted-luxury group-hover:text-gold transition-colors">
                          {service.category} • {service.timeline}
                        </span>

                        <h3 className="font-display text-xl font-bold mb-2 group-hover:text-gold transition-colors line-clamp-1">{service.title}</h3>
                        <p className="text-secondary-luxury mb-5 leading-relaxed text-xs line-clamp-2">
                          {service.description}
                        </p>

                        {/* Service features checklist */}
                        <ul className="space-y-1.5 mb-6 text-[11px] font-light text-secondary-luxury">
                          {service.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle size={10} className="text-gold shrink-0" />
                              <span className="truncate">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-gold/10 flex items-center justify-between mt-auto">
                        <span className="text-xs font-semibold opacity-70">
                          Starts at ₹{service.estimatedCostMin >= 1000000 ? `${(service.estimatedCostMin / 10000000).toFixed(1)} Cr` : `${(service.estimatedCostMin / 100000).toFixed(0)} Lakhs`}
                        </span>
                        <span className="text-gold font-bold text-xs flex items-center gap-1.5">
                          Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-32">
        <div className="bg-charcoal text-cream rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/5" />
          <div className="relative z-10">
            <h2 className="font-display text-4xl font-bold mb-4">Not sure which service you need?</h2>
            <p className="text-cream/80 max-w-2xl mx-auto mb-8">Our design experts can assess your space and recommend the perfect turnkey solution for your budget.</p>
            <Link to="/book-consultation" className="px-8 py-4 rounded-full bg-gold text-charcoal font-bold hover:bg-white transition-all inline-block shadow-lg">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
