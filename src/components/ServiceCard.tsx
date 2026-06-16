import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
  slug?: string;
  index?: number;
}

export default function ServiceCard({ title, description, image, slug, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative rounded-2xl overflow-hidden glass border border-gold/10 shadow-glass hover:-translate-y-1 transition-transform"
    >
      <div className="h-48 w-full overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=800&q=80'}
          alt={title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-charcoal/70 dark:text-cream/70 line-clamp-2 mb-4">{description}</p>
        <Link
          to={slug ? `/services/${slug}` : '/services'}
          className="inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline"
        >
          Learn more <ArrowUpRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
}
