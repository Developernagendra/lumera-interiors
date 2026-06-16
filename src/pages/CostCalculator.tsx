import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Sparkles, Clock, Package, Layers } from 'lucide-react';
import { CheckCircle2 } from 'lucide-react';

const roomTypes = ['Living Room', 'Bedroom', 'Kitchen', 'Office', 'Commercial', 'Luxury Villa'];
const designStyles = ['Modern', 'Luxury', 'Minimalist', 'Scandinavian', 'Industrial', 'Traditional', 'Contemporary', 'Bohemian'];

interface Result {
  estimatedCost: { min: number; max: number; average: number };
  materialSuggestions: string[];
  timeline: string;
  recommendedPackage: string;
}

export default function CostCalculator() {
  const [form, setForm] = useState({ roomType: roomTypes[0], area: '', budget: '', designStyle: designStyles[0] });
  const [contact, setContact] = useState({ name: '', email: '', phone: '' });
  const [showContact, setShowContact] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const calculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResult({
        estimatedCost: { min: 200000, max: 500000, average: 350000 },
        materialSuggestions: ['Premium Plywood', 'Laminate Finish', 'Hardware Fittings'],
        timeline: '45 Days',
        recommendedPackage: 'Premium'
      });
    }, 1500);
  };

  const inputClass = 'w-full px-4 py-3 rounded-lg bg-white/60 dark:bg-white/5 border border-gold/20 focus:outline-none focus:ring-2 focus:ring-gold';

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-gold uppercase tracking-widest text-sm mb-2 flex items-center justify-center gap-2">
          <Sparkles size={16} /> AI-Powered
        </p>
        <h1 className="font-display text-4xl font-bold">Interior Cost Calculator</h1>
        <p className="mt-3 text-charcoal/60 dark:text-cream/60">
          Get an instant estimate, material suggestions, and recommended package based on your room and style.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.form
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={calculate}
          className="glass rounded-2xl p-6 border border-gold/10 space-y-4"
        >
          <div>
            <label className="text-sm font-medium mb-1 block">Room Type</label>
            <select className={inputClass} value={form.roomType} onChange={(e) => setForm({ ...form, roomType: e.target.value })}>
              {roomTypes.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Area (sq ft)</label>
            <input required type="number" min="50" placeholder="e.g. 450" className={inputClass} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Budget (optional, ₹)</label>
            <input type="number" min="0" placeholder="e.g. 500000" className={inputClass} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Design Style</label>
            <select className={inputClass} value={form.designStyle} onChange={(e) => setForm({ ...form, designStyle: e.target.value })}>
              {designStyles.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="border-t border-gold/10 pt-4">
            <label className="flex items-center gap-2 text-sm font-medium mb-3">
              <input type="checkbox" checked={showContact} onChange={(e) => setShowContact(e.target.checked)} />
              Send me a detailed quote via email/phone
            </label>
            {showContact && (
              <div className="space-y-3">
                <input required placeholder="Full Name" className={inputClass} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                <input required type="email" placeholder="Email" className={inputClass} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                <input required placeholder="Phone" className={inputClass} value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 rounded-full bg-gold text-charcoal font-semibold hover:bg-gold-light transition flex items-center justify-center gap-2 disabled:opacity-60">
            <Calculator size={18} /> {loading ? 'Calculating...' : 'Calculate Estimate'}
          </button>
        </motion.form>

        {/* Result Panel */}
        <div className="glass rounded-2xl p-6 border border-gold/10 min-h-[300px]">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col items-center justify-center text-center text-charcoal/50 dark:text-cream/50 py-16">
                <Calculator size={40} className="text-gold mb-4" />
                <p>Fill in the details and click "Calculate Estimate" to see your personalized AI-generated recommendation.</p>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold mb-1">Estimated Cost</p>
                  <p className="font-display text-3xl font-bold">
                    ₹{result.estimatedCost.min.toLocaleString()} - ₹{result.estimatedCost.max.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="text-gold" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold">Estimated Timeline</p>
                    <p className="font-semibold">{result.timeline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Package className="text-gold" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold">Recommended Package</p>
                    <p className="font-semibold">{result.recommendedPackage}</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="text-gold" size={20} />
                    <p className="text-xs uppercase tracking-wider text-gold">Material Suggestions</p>
                  </div>
                  <ul className="space-y-2">
                    {result.materialSuggestions.map((m) => (
                      <li key={m} className="text-sm flex items-start gap-2">
                        <span className="text-gold mt-1">•</span> {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
