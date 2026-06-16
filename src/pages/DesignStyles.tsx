import { motion } from 'framer-motion';
import { Sparkles, HelpCircle, ArrowRight, Grid, Heart } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom'

interface StyleDetail {
  name: string;
  description: string;
  palette: string[];
  tips: string[];
  materials: string[];
  moodBoard: string[];
  image: string;
}

const styles: StyleDetail[] = [
  {
    name: 'Modern',
    description: 'Focuses on clean, crisp lines, a simple color palette, and the use of materials like metal, glass, and steel.',
    palette: ['#FFFFFF', '#333333', '#888888', '#D4AF37'],
    tips: ['Keep clutter to a minimum', 'Use geometric shapes', 'Prioritize natural light'],
    materials: ['Tempered Glass', 'Polished Steel', 'Anodized Aluminum', 'Quartzite'],
    moodBoard: ['Structured', 'Monochromatic', 'Refined', 'Linear'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Scandinavian',
    description: 'Characterized by simplicity, minimalism, and functionality, drawing inspiration from Nordic nature.',
    palette: ['#F5F5F5', '#E0D6C8', '#A2B5B0', '#4A4A4A'],
    tips: ['Incorporate natural wood', 'Use soft, cozy textiles', 'Maximize natural light'],
    materials: ['Light Ash Wood', 'Bouclé Linen', 'Raw Terracotta', 'Wool Flannel'],
    moodBoard: ['Cozy Hygge', 'Organic', 'Functional', 'Bright'],
    image: 'https://images.unsplash.com/photo-1556910103-1c02745a8728?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Minimalist',
    description: 'An evolution of modern design where the phrase "less is more" dictates every design decision.',
    palette: ['#FFFFFF', '#F0F0F0', '#1A1A1A', '#E8E8E8'],
    tips: ['Empty space is a design element', 'Conceal storage', 'Use a monochromatic palette'],
    materials: ['Matte Concrete', 'Smoked Oak', 'Brushed Brass', 'Vegan Leather'],
    moodBoard: ['Spatial Harmony', 'Sublime', 'Concealed', 'Serene'],
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Luxury',
    description: 'Defined by bespoke furniture, high-end materials, rich textures, and uncompromising attention to detail.',
    palette: ['#1C1C1C', '#D4AF37', '#2A2A2A', '#F9F6F0'],
    tips: ['Use velvet and silk', 'Incorporate statement art', 'Layered lighting is crucial'],
    materials: ['Italian Calacatta Marble', 'Brushed Gold Trims', 'Plush Silk Velvet', 'Suede Paneling'],
    moodBoard: ['Opulent', 'Bespoke', 'Sensory', 'Timeless Grandeur'],
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Industrial',
    description: 'Draws inspiration from old factories and industrial spaces, leaving raw elements exposed.',
    palette: ['#3A3A3A', '#8B4513', '#696969', '#A9A9A9'],
    tips: ['Expose brick and pipes', 'Use weathered wood', 'Incorporate vintage metal'],
    materials: ['Exposed Red Brick', 'Reclaimed Distressed Wood', 'Black Cast Iron', 'Wrought Wire Mesh'],
    moodBoard: ['Raw Chic', 'Warehouse', 'Gritty Elegance', 'Structural'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Contemporary',
    description: 'Refers to what is popular right now, often blending different styles with fluid, curved lines.',
    palette: ['#FAFAFA', '#121212', '#C0C0C0', '#4B0082'],
    tips: ['Focus on line and form', 'Use neutral backgrounds', 'Add pops of bold color'],
    materials: ['Ribbed Glass Panels', 'Satin Nickel Accents', 'Curved Terrazzo', 'Bouclé Weaves'],
    moodBoard: ['Fluid Forms', 'Dynamic', 'Evolving', 'Bold Accents'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Traditional',
    description: 'Rooted in European sensibilities, featuring classic details, sumptuous furnishings, and an abundance of accessories.',
    palette: ['#8B0000', '#DAA520', '#2F4F4F', '#F5DEB3'],
    tips: ['Symmetry is key', 'Use rich, dark woods', 'Incorporate detailed millwork'],
    materials: ['Dark Mahogany Wood', 'Wainscoting Panels', 'Plush Brocade Fabrics', 'Polished Brass'],
    moodBoard: ['Heritage', 'Symmetrical', 'Stately', 'Classic Warmth'],
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Bohemian',
    description: 'A free-spirited aesthetic that mixes cultures, colors, and artistic expressions without strict rules.',
    palette: ['#D2691E', '#556B2F', '#8B008B', '#FF8C00'],
    tips: ['Mix patterns fearlessly', 'Add lots of plants', 'Use vintage or handmade items'],
    materials: ['Woven Rattan/Cane', 'Terracotta Tiles', 'Jute Fiber Rugs', 'Macramé Knots'],
    moodBoard: ['Eclectic Spirit', 'Vibrant', 'Earthy', 'Artisanal'],
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80'
  }
];

export default function DesignStyles() {
  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury relative">
      <SEO
        title="Design Styles Explorer | Lumera Interiors"
        description="Discover the perfect interior design style for your space, from Minimalist to Luxury and Bohemian."
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Aesthetic Explorer</span>
          <h1 className="section-heading mt-4 mb-6">
            Find Your Interior <span className="text-gold italic font-light">Aesthetic</span>
          </h1>
          <p className="text-secondary-luxury text-lg leading-relaxed font-light">
            Explore the world's most defining design movements. Use this tactile visual guide to discover the design language that speaks to your personality.
          </p>
        </motion.div>
      </section>

      {/* Mood Boards Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {styles.map((style, i) => (
            <motion.div
              key={style.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i % 2 * 0.2, duration: 0.8 }}
              className="group p-6 rounded-[32px] bg-white dark:bg-[#1C1B1A] border border-gold/10 hover:shadow-xl hover:border-gold/30 transition-all duration-500"
            >
              {/* Image Frame */}
              <div className="overflow-hidden rounded-2xl mb-8 relative aspect-[16/10] border border-gold/5">
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
                />

                {/* Palette indicators overlay */}
                <div className="absolute bottom-6 right-6 z-20 flex gap-2.5 bg-black/30 backdrop-blur-md px-3 py-2 rounded-full border border-white/10 shadow-lg">
                  {style.palette.map((color, idx) => (
                    <div
                      key={idx}
                      className="w-6 h-6 rounded-full border border-white/40 shadow-inner shrink-0"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Title & Description */}
              <h2 className="font-display text-3xl font-bold mb-4 text-primary-luxury group-hover:text-gold transition-colors">
                {style.name}
              </h2>
              <p className="text-[#475569] dark:text-[#CBD5E1] text-sm leading-relaxed mb-6 font-light">
                {style.description}
              </p>

              {/* Moodboard Tags */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {style.moodBoard.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gold/10 text-gold text-[9px] font-bold uppercase tracking-wider rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Split elements listing */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gold/5 text-xs leading-relaxed">
                {/* Tactile Materials */}
                <div>
                  <h4 className="font-bold tracking-widest uppercase text-gold mb-3 flex items-center gap-1.5">
                    <Grid size={12} />
                    <span>Tactile Materials</span>
                  </h4>
                  <ul className="space-y-1.5 text-secondary-luxury font-light">
                    {style.materials.map((mat, idx) => (
                      <li key={idx} className="truncate">
                        • {mat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Element Tips */}
                <div>
                  <h4 className="font-bold tracking-widest uppercase text-gold mb-3 flex items-center gap-1.5">
                    <Sparkles size={12} />
                    <span>Key Elements</span>
                  </h4>
                  <ul className="space-y-1.5 text-secondary-luxury font-light">
                    {style.tips.map((tip, idx) => (
                      <li key={idx} className="truncate">
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Help */}
      <section className="max-w-4xl mx-auto px-6 lg:px-12 mt-24 text-center">
        <div className="p-8 rounded-[24px] bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm flex flex-col items-center">
          <HelpCircle size={36} className="text-gold mb-4" />
          <h3 className="font-display text-xl font-bold mb-2">Still Looking For Your Style?</h3>
          <p className="text-[#475569] dark:text-[#CBD5E1] text-sm font-light max-w-lg mb-6 leading-relaxed">
            Let’s collaborate. Our designers can help draft custom mood boards, 3D floor plans, and material palettes to uncover your dream aesthetic.
          </p>
          <Link
            to="/book-consultation"
            className="button-premium inline-flex items-center gap-2 text-gold hover:text-gold-dark font-bold text-sm"
          >
            <span>Consult with a Designer</span>
            <ArrowRight size={14} />
          </ Link>
        </div>
      </section>
    </div>
  );
}
