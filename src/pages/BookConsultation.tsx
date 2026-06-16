import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { saveInquiry } from '../data/inquiries';

const getBudgetSuggestion = (projectType: string) => {
  switch (projectType) {
    case 'Modular Kitchen':
      return '₹80,000 – ₹4 Lakhs';
    case 'Bedroom':
    case 'Bedroom Interior':
      return '₹50,000 – ₹3 Lakhs';
    case 'Living Room':
    case 'Living Room Interior':
      return '₹1 – ₹5 Lakhs';
    case 'Home Interior':
    case 'Full Home Interior':
    case 'Luxury Villa':
      return '₹3 – ₹20 Lakhs+';
    case 'Commercial Space':
    case 'Office Interior':
    case 'Commercial Interior':
      return '₹5 – ₹50 Lakhs+';
    default:
      return null;
  }
};

export default function BookConsultation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    projectType: '',
    propertyType: '',
    budget: '',
    date: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'Please enter your city.';
    }
    if (!formData.projectType) {
      newErrors.projectType = 'Please select a project type.';
    }
    if (!formData.propertyType) {
      newErrors.propertyType = 'Please enter or select a property type.';
    }
    if (!formData.budget) {
      newErrors.budget = 'Please select a budget range.';
    }
    if (!formData.date) {
      newErrors.date = 'Please select a preferred consultation date.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter details about your space.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      // Save inquiry locally using our localStorage helper
      saveInquiry(formData);
      
      setSubmittedData(formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        city: '',
        projectType: '',
        propertyType: '',
        budget: '',
        date: '',
        message: ''
      });
    }, 1500);
  };

  const getWhatsAppLink = () => {
    if (!submittedData) return '';
    const text = `Hello Luméra Interiors,\n\nI have submitted a consultation request.\n\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\nProject Type: ${submittedData.projectType}\n\nPlease contact me regarding my interior design project.`;
    return `https://wa.me/918603129409?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-cream/30 dark:bg-charcoal text-primary-luxury relative">
      <SEO title="Book Consultation | Lumera Interiors" description="Schedule a free interior design consultation with our experts." />

      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-24 items-start">
          
          {/* Information Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2 flex flex-col justify-center">
            <span className="text-gold font-bold tracking-widest uppercase text-xs mb-4 block">Take The First Step</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Book Your Free <span className="text-gold italic">Consultation</span>
            </h1>
            <p className="text-secondary-luxury text-lg leading-relaxed mb-10 font-light">
              Transform your vision into reality. Meet with our principal designers to discuss your floor plans, aesthetic preferences, and project timeline.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-primary-luxury">In-Studio or Site Visit</h4>
                  <p className="text-sm text-secondary-luxury font-light">We can meet at our design studio, or our experts can visit your property directly.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-primary-luxury">60-Minute Deep Dive</h4>
                  <p className="text-sm text-secondary-luxury font-light">A comprehensive session covering spatial planning, material selection, and budget estimation.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-3">
            <div className="bg-white dark:bg-[#1C1B1A] rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gold/10 relative overflow-hidden">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="relative">
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.name ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="name" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.name ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Full Name *
                    </label>
                    {errors.name && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.name}</span>}
                  </div>

                  {/* Phone Number */}
                  <div className="relative">
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.phone ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="phone" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.phone ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Phone Number *
                    </label>
                    {errors.phone && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="relative">
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.email ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="email" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.email ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Email Address *
                    </label>
                    {errors.email && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.email}</span>}
                  </div>

                  {/* City */}
                  <div className="relative">
                    <input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.city ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="city" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.city ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      City *
                    </label>
                    {errors.city && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.city}</span>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Project Type */}
                  <div className="relative">
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => handleChange('projectType', e.target.value)}
                      className={`w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.projectType ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury appearance-none`}
                    >
                      <option value="" disabled hidden></option>
                      <option value="Home Interior">Home Interior</option>
                      <option value="Modular Kitchen">Modular Kitchen</option>
                      <option value="Living Room">Living Room</option>
                      <option value="Bedroom">Bedroom</option>
                      <option value="Office Interior">Office Interior</option>
                      <option value="Commercial Space">Commercial Space</option>
                      <option value="Renovation">Renovation</option>
                      <option value="Luxury Villa">Luxury Villa</option>
                    </select>
                    <label 
                      htmlFor="projectType" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.projectType ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Project Type *
                    </label>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-luxury text-[10px]">▼</div>
                    {errors.projectType && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.projectType}</span>}
                    {!errors.projectType && formData.projectType && getBudgetSuggestion(formData.projectType) && (
                      <div className="text-xs text-gold mt-1 pl-1 font-medium">
                        Estimated Range: {getBudgetSuggestion(formData.projectType)}
                      </div>
                    )}
                  </div>

                  {/* Property Type */}
                  <div className="relative">
                    <input
                      id="propertyType"
                      type="text"
                      value={formData.propertyType}
                      onChange={(e) => handleChange('propertyType', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.propertyType ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="propertyType" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.propertyType ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Property Type (e.g. 3BHK, Villa) *
                    </label>
                    {errors.propertyType && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.propertyType}</span>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Budget Range */}
                  <div className="relative">
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      className={`w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.budget ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury appearance-none`}
                    >
                      <option value="" disabled hidden></option>
                      <option value="Basic Interior (₹50,000 – ₹2 Lakhs)">Basic Interior (₹50,000 – ₹2 Lakhs)</option>
                      <option value="Standard Interior (₹2 – ₹5 Lakhs)">Standard Interior (₹2 – ₹5 Lakhs)</option>
                      <option value="Premium Interior (₹5 – ₹10 Lakhs)">Premium Interior (₹5 – ₹10 Lakhs)</option>
                      <option value="Luxury Interior (₹10 – ₹20 Lakhs)">Luxury Interior (₹10 – ₹20 Lakhs)</option>
                      <option value="Ultra Luxury (₹20 Lakhs+)">Ultra Luxury (₹20 Lakhs+)</option>
                    </select>
                    <label 
                      htmlFor="budget" 
                      className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.budget ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                    >
                      Budget Range *
                    </label>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-luxury text-[10px]">▼</div>
                    {errors.budget && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.budget}</span>}
                  </div>

                  {/* Preferred Date */}
                  <div className="relative">
                    <input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                        errors.date ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                      } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="date" 
                      className="absolute left-4 top-1.5 text-xs text-gold"
                    >
                      Preferred Consultation Date *
                    </label>
                    {errors.date && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.date}</span>}
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`peer w-full bg-charcoal/5 dark:bg-cream/5 border ${
                      errors.message ? 'border-red-500' : 'border-transparent focus:border-gold/30'
                    } rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury resize-none`}
                    placeholder=" "
                  />
                  <label 
                    htmlFor="message" 
                    className={`absolute left-4 transition-all duration-300 origin-left pointer-events-none ${
                        formData.message ? 'top-1.5 text-xs text-[#111827] dark:text-white' : 'top-4 text-sm text-[#64748B]'
                      }`}
                  >
                    Describe Your Space Brief... *
                  </label>
                  {errors.message && <span className="text-red-500 text-[11px] block mt-1 pl-1">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="button-premium w-full py-4 rounded-full bg-gold text-[#1C1B1A] font-bold text-base hover:bg-gold-light hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {isSubmitting ? 'Booking Consultation...' : <>Book Free Consultation <ArrowRight size={18} /></>}
                </button>
              </form>

              {/* Trust Elements Badges */}
              <div className="mt-8 pt-6 border-t border-gold/10 grid grid-cols-2 md:grid-cols-3 gap-4 text-center text-xs font-semibold text-secondary-luxury">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold text-sm font-bold">✓</span> Budget-Friendly Solutions
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold text-sm font-bold">✓</span> Transparent Pricing
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold text-sm font-bold">✓</span> Customized Design Packages
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-gold text-sm font-bold">✓</span> No Hidden Charges
                </div>
                <div className="flex items-center justify-center gap-1.5 col-span-2 md:col-span-1">
                  <span className="text-gold text-sm font-bold">✓</span> Free Initial Consultation
                </div>
              </div>

            </div>

            {/* New Trust Section below the form container */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 bg-white/5 dark:bg-[#1C1B1A]/50 border border-gold/15 rounded-3xl p-6 shadow-md"
            >
              <h4 className="text-gold font-bold text-sm uppercase tracking-wider mb-4 text-center">Why Choose Us</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Affordable Packages for Every Budget",
                  "Free Design Consultation",
                  "Transparent Pricing Structure",
                  "No Hidden Costs",
                  "Customized Interior Solutions",
                  "Serving Bihar & Across India"
                ].map((text, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-primary-luxury">
                    <span className="text-[#25D366] font-bold text-sm shrink-0">✔</span>
                    <span className="font-light">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && submittedData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-[#1C1B1A] border border-gold/20 rounded-[32px] p-8 md:p-10 shadow-2xl max-w-lg w-full text-center relative overflow-hidden"
            >
              <div className="w-20 h-20 rounded-full bg-gold/15 text-gold flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-[#25D366] font-bold text-lg mb-2 flex items-center justify-center gap-1.5">
                <span>✅ Inquiry Submitted Successfully</span>
              </h3>
              <h4 className="font-display text-2xl font-bold text-primary-luxury mb-4">
                Thank you for your inquiry!
              </h4>
              <p className="text-secondary-luxury text-sm font-light leading-relaxed mb-8">
                Our team will contact you within 24 hours and provide a customized quotation based on your requirements and budget.
              </p>
              
              <div className="flex flex-col gap-4">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-premium w-full py-4 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#20ba5a] hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  Continue on WhatsApp
                </a>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setSubmittedData(null);
                  }}
                  className="button-premium w-full py-3.5 rounded-full border border-charcoal/10 dark:border-white/10 hover:bg-charcoal/5 dark:hover:bg-white/5 text-primary-luxury text-sm font-bold transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
