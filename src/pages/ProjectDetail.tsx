import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Layers, 
  User, 
  Maximize2, 
  DollarSign, 
  Star, 
  Quote, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { projects } from '../data/projects.ts';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import SEO from '../components/SEO';

const categoryGallery: { [key: string]: string[] } = {
  'Living Room': [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
  ],
  'Kitchen': [
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
  ],
  'Bedroom': [
    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=800&q=80',
  ],
  'Luxury': [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
  ],
  'Office': [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497215848143-2280d922bb7a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
  ],
};

const defaultGallery = [
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
];

const styleMaterials: { [key: string]: string[] } = {
  'Luxury': ['Calacatta Italian Marble', 'Brushed Champagne Gold Fixtures', 'Custom Walnut Veneers', 'Velvet & Silk Paneling', 'Bespoke Crystal Glass'],
  'Minimalist': ['Raw Concrete Finishes', 'Natural White Oak', 'Matte Black Powder-Coated Steel', 'Microcement Floors', 'Recycled Wool Textiles'],
  'Scandinavian': ['Bleached Ash Wood', 'Pure Linen Fabrics', 'Handwoven Cotton Rugs', 'Matte White Ceramics', 'Soft Leather Accents'],
  'Industrial': ['Exposed Steel I-Beams', 'Reclaimed Barn Wood', 'Raw Burnished Copper Pipes', 'Distressed Leather Upholstery', 'Micro-textured Concrete'],
  'Contemporary': ['Tinted Float Glass', 'High-Gloss Lacquered Finishes', 'Brushed Gunmetal Details', 'Sculptural Solid Surfaces', 'Organic Curved Bouclé'],
};

const defaultMaterials = ['Premium Solid Ash Wood', 'Quartz Countertops', 'Brushed Brass Fittings', 'High-density Foam Upholstery', 'Custom Textured Paints'];

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p._id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-24 text-center min-h-screen bg-[#FAFAFA] dark:bg-[#111827] flex flex-col items-center justify-center">
        <SEO title="Project Not Found | Lumera Interiors" description="The requested interior design project cannot be located." />
        <h2 className="font-display text-3xl font-bold mb-4">Project Not Found</h2>
        <p className="text-muted-luxury mb-8">The project you are looking for has moved or does not exist.</p>
        <Link to="/portfolio" className="button-premium px-8 py-3.5 bg-gold text-[#1C1B1A] font-bold rounded-full hover:bg-gold-light hover:shadow-lg transition-all flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
      </div>
    );
  }

  // Format budget
  const formatBudget = (value?: number) => {
    if (!value) return '₹15 Lakhs';
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(value / 100000).toFixed(0)} Lakhs`;
  };

  // Generate Area
  const getMockArea = (pid: string) => {
    const numeric = parseInt(pid.replace(/\D/g, '')) || 3;
    const area = (numeric * 450) % 2500 + 1200;
    return `${area.toLocaleString('en-IN')} sq ft`;
  };

  const galleryImages = categoryGallery[project.category] || defaultGallery;
  const materials = styleMaterials[project.style] || defaultMaterials;

  // Placeholder raw concrete image for before slider
  const beforeImage = 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80';

  return (
    <div className="pt-20 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury relative">
      <SEO 
        title={`${project.title} | Lumera Interiors`} 
        description={project.description} 
      />

      {/* Hero Header */}
      <section className="relative h-[65vh] w-full flex items-end justify-start overflow-hidden">
        {/* Full screen background */}
        <div className="absolute inset-0 z-0">
          <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-transparent" />
        </div>

        {/* Back Link */}
        <div className="absolute top-10 left-6 lg:left-12 z-20">
          <Link to="/portfolio" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 text-xs font-semibold hover:bg-white/20 transition-all">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
        </div>

        {/* Metadata info */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3.5 py-1 bg-gold text-[#1C1B1A] text-[10px] font-bold uppercase tracking-wider rounded-full">
              {project.style}
            </span>
            <span className="px-3.5 py-1 bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-full backdrop-blur-sm border border-white/10">
              {project.category}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">
            {project.title}
          </h1>

          {/* Quick Specifications Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/20 text-white/80 max-w-4xl">
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-gold shrink-0" />
              <div>
                <p className="text-[9px] uppercase tracking-widest text-gold font-bold">Location</p>
                <p className="text-sm font-semibold text-white mt-0.5">{project.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Maximize2 size={20} className="text-gold shrink-0" />
              <div>
                <p className="text-[9px] uppercase tracking-widest text-gold font-bold">Area Size</p>
                <p className="text-sm font-semibold text-white mt-0.5">{getMockArea(project._id)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DollarSign size={20} className="text-gold shrink-0" />
              <div>
                <p className="text-[9px] uppercase tracking-widest text-gold font-bold">Investment</p>
                <p className="text-sm font-semibold text-white mt-0.5">{formatBudget(project.budget)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User size={20} className="text-gold shrink-0" />
              <div>
                <p className="text-[9px] uppercase tracking-widest text-gold font-bold">Lead Architect</p>
                <p className="text-sm font-semibold text-white mt-0.5">{project.designerName || 'Aisha Mehta'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Design Story */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">The Vision</span>
              <h2 className="font-display text-3xl font-bold mt-3 mb-6">Design Story</h2>
              <p className="text-secondary-luxury text-base sm:text-lg leading-relaxed font-light mb-6">
                Our objective was to transform this blank slate into a functional, luxury retreat reflecting our client’s cosmopolitan lifestyle. The architectural plan focused on accentuating space volumes, maximizing external natural vistas, and embedding smart lighting controls.
              </p>
              <p className="text-muted-luxury text-sm leading-relaxed font-light">
                {project.description} We integrated custom-fabricated joinery, seamless concealed storage systems, and detailed wall moldings to establish an elegant geometric framework. Each finish was hand-sourced, selecting specific stone blocks and fabric weaves to secure consistency in the design language.
              </p>
            </div>

            {/* Before / After Slider */}
            <div>
              <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
                <Sparkles size={22} className="text-gold" />
                <span>Before & After Transformation</span>
              </h3>
              <BeforeAfterSlider beforeImage={beforeImage} afterImage={project.images[0]} />
              <p className="text-xs text-muted-luxury mt-3 italic text-center">Drag the center slider to inspect our meticulous detailing and raw construction completion.</p>
            </div>

            {/* Gallery */}
            <div>
              <h3 className="font-display text-2xl font-bold mb-6">Detail Showcase</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {galleryImages.map((imgUrl, idx) => (
                  <div key={idx} className="overflow-hidden rounded-2xl aspect-[4/3] border border-gold/10 hover:shadow-lg transition-all duration-300">
                    <img src={imgUrl} alt="Detail" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Specs & Testimonial Side Panel */}
          <div className="lg:col-span-4 space-y-10 lg:sticky lg:top-28">
            {/* Specs list */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm">
              <h3 className="font-display text-xl font-bold mb-6 pb-4 border-b border-gold/10">Project Details</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between items-center">
                  <span className="text-muted-luxury">Status</span>
                  <span className="font-semibold px-3 py-0.5 rounded-full bg-green-500/10 text-green-600 text-xs">{project.status}</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-luxury">Handover Date</span>
                  <span className="font-semibold text-primary-luxury">{project.completionDate || 'Oct 2024'}</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-luxury">Design Code</span>
                  <span className="font-semibold text-primary-luxury uppercase tracking-wider text-xs">LM-{(project._id)}</span>
                </li>
              </ul>
            </div>

            {/* Materials Used card */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm">
              <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2 text-gold">
                <Layers size={18} />
                <span>Materials Palette</span>
              </h3>
              <ul className="space-y-3.5 text-xs text-secondary-luxury font-medium">
                {materials.map((mat, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Testimonial Glass Card */}
            {project.client && (
              <div 
                className="glass p-8 rounded-3xl border border-gold/15 shadow-glass relative flex flex-col justify-between"
                style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)' }}
              >
                <Quote size={40} className="text-gold/10 absolute top-4 right-6" />
                <div>
                  <div className="flex gap-0.5 text-gold mb-4">
                    {[...Array(project.client.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-primary-luxury text-sm leading-relaxed mb-6 font-light italic">
                    "{project.client.review}"
                  </p>
                </div>
                <div className="flex items-center gap-3 border-t border-gold/10 pt-4 mt-4">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold flex items-center justify-center font-bold text-xs">
                    {project.client.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-primary-luxury">{project.client.name}</h4>
                    <p className="text-[9px] text-muted-luxury uppercase font-semibold tracking-wider">Verified Homeowner</p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
