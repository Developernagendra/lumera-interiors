import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  index?: number;
}

export default function PricingCard({ name, price, description, features, highlighted, index = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative rounded-2xl p-8 border flex flex-col ${
        highlighted
          ? 'bg-charcoal text-cream border-gold shadow-2xl scale-[1.03]'
          : 'glass border-gold/15'
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 right-6 bg-gold text-charcoal text-xs font-bold px-3 py-1 rounded-full">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-2xl font-bold mb-1">{name}</h3>
      <p className={`text-sm mb-4 ${highlighted ? 'text-cream/70' : 'text-charcoal/60 dark:text-cream/60'}`}>{description}</p>
      <p className="font-display text-3xl font-bold mb-6">
        {price}
        <span className="text-sm font-normal opacity-60"> /project</span>
      </p>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <Check size={16} className="text-gold mt-0.5 shrink-0" /> {f}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        className={`text-center py-3 rounded-full font-semibold transition ${
          highlighted
            ? 'bg-gold text-charcoal hover:bg-gold-light'
            : 'border border-gold text-gold hover:bg-gold hover:text-charcoal'
        }`}
      >
        Choose Plan
      </Link>
    </motion.div>
  );
}
