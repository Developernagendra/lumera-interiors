import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Clock, Wallet, CalendarCheck, CheckCircle, Home, ChefHat, BedDouble, Sofa, Briefcase, Castle, Maximize, Hammer, Armchair, Building } from 'lucide-react';
import { services } from '../data/services.ts';
import SEO from '../components/SEO';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <NotFound />;
  }

  const iconMap: Record<string, any> = { Home, ChefHat, BedDouble, Sofa, Briefcase, Castle, Maximize, Hammer, Armchair, Building };
  const IconComponent = iconMap[service.iconName || 'Home'] || CheckCircle;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <SEO title={`${service.title} | Lumera Interiors`} description={service.description} />

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/60 dark:text-cream/60 hover:text-gold transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Services
        </Link>
        
        <div className="bg-charcoal text-cream rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 md:p-16 opacity-5 pointer-events-none">
             <IconComponent size={300} />
          </div>
          
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              {service.category}
            </span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              {service.title}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-cream/80 text-lg md:text-xl leading-relaxed"
            >
              {service.description}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-3 gap-12 lg:gap-24">
        {/* Main Content */}
        <div className="md:col-span-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-display text-3xl font-bold mb-6">What We Offer</h2>
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4 p-6 rounded-2xl bg-cream/30 dark:bg-charcoal/30 border border-gold/10">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <p className="font-semibold">{feature}</p>
                </div>
              ))}
            </div>

            <h2 className="font-display text-3xl font-bold mb-6">The Process</h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gold/20 before:to-transparent">
              {[
                { title: 'Initial Consultation', desc: 'Understanding your requirements and space.' },
                { title: 'Design & Planning', desc: 'Creating 3D renders and selecting materials.' },
                { title: 'Execution', desc: 'On-site work and custom manufacturing.' },
                { title: 'Handover', desc: 'Final styling and project completion.' }
              ].map((step, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-charcoal bg-gold text-charcoal shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-bold">
                    {i + 1}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-2xl bg-white dark:bg-charcoal shadow-sm border border-gold/10 hover:border-gold/30 transition-colors">
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-charcoal/70 dark:text-cream/70 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="sticky top-32 p-8 rounded-3xl bg-charcoal text-cream shadow-2xl border border-gold/20"
          >
            <h3 className="font-display text-2xl font-bold mb-8 text-center">Project Overview</h3>
            
            <div className="space-y-6 mb-8">
              <div>
                <span className="text-cream/50 text-xs font-bold uppercase tracking-wider block mb-1">Estimated Timeline</span>
                <div className="flex items-center gap-3 font-semibold text-lg">
                  <Clock size={20} className="text-gold" /> {service.timeline}
                </div>
              </div>
              <div className="h-px w-full bg-gold/10" />
              <div>
                <span className="text-cream/50 text-xs font-bold uppercase tracking-wider block mb-1">Estimated Budget</span>
                <div className="flex items-center gap-3 font-semibold text-lg">
                  <Wallet size={20} className="text-gold" /> ₹{(service.estimatedCostMin / 100000).toFixed(1)}L - ₹{(service.estimatedCostMax / 100000).toFixed(1)}L
                </div>
              </div>
            </div>

            <Link 
              to="/book-consultation" 
              className="w-full py-4 rounded-full bg-gold text-charcoal font-bold hover:bg-white transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <CalendarCheck size={18} /> Book Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
