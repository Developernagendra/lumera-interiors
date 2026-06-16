import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a typical interior design project take?',
    a: 'Project timelines vary by scope — a single room redesign can take 3-6 weeks, while full home or commercial turnkey projects typically take 8-20 weeks from design to handover.',
  },
  {
    q: 'Do you provide 3D visualizations before execution?',
    a: 'Yes, our Premium and Luxury packages include detailed 3D renders and walkthroughs so you can visualize your space before any work begins.',
  },
  {
    q: 'What is included in the free consultation?',
    a: 'Our free consultation includes a discussion of your requirements, budget, style preferences, and an initial design direction along with a rough cost estimate.',
  },
  {
    q: 'Can I track the progress of my project online?',
    a: 'Absolutely. Registered clients get access to a personal dashboard showing real-time project status, progress photos, and milestone updates.',
  },
  {
    q: 'Do you offer services outside major cities?',
    a: 'Yes, we serve clients across India for both design consultation (remote) and on-site execution, depending on project scope and location.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto divide-y divide-gold/10">
      {faqs.map((faq, i) => (
        <div key={i} className="py-4">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between text-left gap-4"
          >
            <span className="font-display text-lg font-semibold">{faq.q}</span>
            <motion.span animate={{ rotate: open === i ? 180 : 0 }}>
              <ChevronDown className="text-gold" />
            </motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden text-sm text-charcoal/70 dark:text-cream/70 mt-3"
              >
                {faq.a}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
