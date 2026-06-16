import { motion } from 'framer-motion';
import { Check, X, Star, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const TIERS = [
  {
    name: 'Basic',
    price: '1.00',
    unit: 'Lakh',
    description: 'Perfect for compact homes looking for a smart, modern interior refresh.',
    icon: Check,
    features: [
      'Standard Modular Kitchen',
      'Basic Wardrobes (2 Rooms)',
      'Essential False Ceiling',
      'Standard Lighting Fixtures',
      '1 Coat Primer + 2 Coats Paint',
      'Basic Deep Cleaning'
    ],
    highlighted: false,
    color: 'border-gold/10'
  },
  {
    name: 'Premium',
    price: '2.00',
    unit: 'Lakh',
    description: 'Our most popular turnkey solution for complete 2BHK/3BHK homes.',
    icon: Star,
    features: [
      'Premium Acrylic/Glass Kitchen',
      'Custom Wardrobes & TV Unit',
      'Intricate False Ceiling Designs',
      'Ambient & Cove Lighting',
      'Premium Emulsion Paint',
      'Basic Smart Home Setup',
      'Premium Deep Cleaning'
    ],
    highlighted: true,
    color: 'border-2 border-gold shadow-[0_20px_50px_rgba(201,168,106,0.18)]'
  },
  {
    name: 'Luxury',
    price: '4.00',
    unit: 'Lakh',
    description: 'Uncompromising luxury and bespoke finishes for large villas and penthouses.',
    icon: Shield,
    features: [
      'Italian Kitchen with Island',
      'Walk-in Wardrobes',
      'Bespoke Wall Paneling & Art',
      'Imported Lighting & Chandeliers',
      'Luxury Texture Painting',
      'Full Home Automation',
      'Imported Marble Polishing',
      'White Glove Handover'
    ],
    highlighted: false,
    color: 'border-gold/10'
  }
];

export default function Pricing() {
  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury relative">
      <SEO
        title="Pricing Packages | Lumera Interiors"
        description="Transparent and premium interior design packages starting from ₹4.99 Lakh."
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Transparent Pricing</span>
          <h1 className="section-heading mt-4 mb-6">
            Budget-Friendly Pricing, <span className="text-gold italic font-light">Zero Surprises</span>
          </h1>
          <p className="text-secondary-luxury text-lg leading-relaxed font-light">
            Choose from our curated turnkey packages or book a consultation for a custom bill of materials mapped to your specific floor plan.
          </p>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier, i) => {
            const IconComponent = tier.icon;
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`glass p-8 md:p-10 rounded-[32px] bg-white dark:bg-[#1C1B1A]/85 border flex flex-col justify-between hover:-translate-y-2 transition-all duration-500 relative ${tier.color} ${tier.highlighted ? 'py-12 lg:-translate-y-4 shadow-xl' : 'shadow-sm'
                  }`}
              >
                {tier.highlighted && (
                  <div className="absolute top-[-16px] left-1/2 -translate-x-1/2 bg-gold text-[#1C1B1A] font-bold text-[10px] uppercase tracking-widest py-1.5 px-4.5 rounded-full shadow-md">
                    Recommended Choice
                  </div>
                )}

                <div>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gold/15 text-gold`}>
                    <IconComponent size={20} />
                  </div>

                  <h3 className="font-display text-2xl font-bold mb-2 text-primary-luxury">{tier.name}</h3>
                  <p className="text-muted-luxury text-xs mb-8 h-10 font-light leading-relaxed">{tier.description}</p>

                  {/* Starting Price Box */}
                  <div className="mb-8 p-6 rounded-2xl bg-charcoal/5 dark:bg-white/5 border border-gold/5">
                    <span className="text-[9px] uppercase tracking-widest text-gold font-bold">Starting Investment</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-3xl font-display font-bold text-primary-luxury">₹</span>
                      <span className="text-6xl font-display font-[800] text-[#0F172A] dark:text-white">{tier.price}</span>
                      <span className="text-sm font-semibold text-muted-luxury">{tier.unit}</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-4">Includes</p>
                  <ul className="space-y-4 mb-10 text-xs font-light text-[#111827] dark:text-white">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={14} className="text-gold shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/book-consultation"
                  className={`button-premium block w-full py-4 text-center rounded-full font-bold transition-all duration-300 ${tier.highlighted
                      ? 'bg-gold text-[#1C1B1A] hover:bg-gold-light hover:shadow-lg'
                      : 'bg-charcoal/5 dark:bg-cream/5 text-primary-luxury hover:bg-gold hover:text-[#1C1B1A]'
                    }`}
                >
                  Get Detailed Estimate
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 mb-32 relative z-10 hidden md:block">
        <h2 className="font-display text-3xl font-bold text-center mb-16">Feature Comparison</h2>
        <div className="overflow-x-auto rounded-[24px] border border-gold/10 bg-white dark:bg-[#1C1B1A] shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gold/15 bg-charcoal/5 dark:bg-white/5">
                <th className="p-5 font-display font-bold text-base text-primary-luxury">Service Elements</th>
                <th className="p-5 font-display font-bold text-base text-center text-primary-luxury">Basic</th>
                <th className="p-5 font-display font-bold text-base text-center text-gold bg-gold/5">Premium</th>
                <th className="p-5 font-display font-bold text-base text-center text-primary-luxury">Luxury</th>
              </tr>
            </thead>
            <tbody className="text-xs font-light text-[#111827] dark:text-white">
              {[
                ['Bespoke Space Planning & 3D Renders', true, true, true],
                ['Dedicated Site Project Manager', false, true, true],
                ['Concealed LED Cove Light Systems', false, true, true],
                ['Material Sourcing Assortment Options', 'Standard', 'Premium Quality', 'Imported Exclusive'],
                ['Post-Handover Quality Warranty', '1 Year', '5 Years', '10 Years'],
                ['Deep Post-Construction Cleaning', true, true, 'White Glove Styling'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-gold/5 hover:bg-charcoal/5 dark:hover:bg-cream/5 transition-colors">
                  <td className="p-5 font-semibold text-primary-luxury">{row[0]}</td>
                  {[1, 2, 3].map(col => {
                    const cellVal = row[col];
                    const isColHighlighted = col === 2;
                    return (
                      <td key={col} className={`p-5 text-center ${isColHighlighted ? 'bg-gold/5 font-semibold text-primary-luxury' : ''}`}>
                        {typeof cellVal === 'boolean'
                          ? (cellVal ? <Check size={16} className="mx-auto text-gold" /> : <X size={14} className="mx-auto text-muted-luxury opacity-30" />)
                          : <span>{cellVal}</span>
                        }
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <div className="bg-gradient-to-b from-[#1C1B1A] to-[#0F172A] text-cream rounded-[32px] p-12 relative overflow-hidden border border-gold/10">
          <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold mb-4 text-white">Need a Bespoke Estimate?</h2>
            <p className="text-[rgba(255,255,255,0.85)] font-light mb-8 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Skip package generalizations. Book a complimentary site audit, and our architects will supply a tailored 3D floor plan and custom billing.
            </p>
            <Link
              to="/book-consultation"
              className="button-premium inline-flex items-center gap-2 px-8 py-4 bg-gold text-[#1C1B1A] font-bold rounded-full hover:bg-white hover:text-charcoal transition-all shadow-lg shadow-gold/20"
            >
              <span>Schedule Site Visit</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
