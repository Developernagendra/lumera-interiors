import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Compass } from 'lucide-react';
import SEO from '../components/SEO';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', projectType: '', budget: '', message: '' });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-28 pb-16 min-h-screen bg-[#FAFAFA] dark:bg-[#111827] text-primary-luxury relative">
      <SEO 
        title="Contact Us | Lumera Interiors" 
        description="Get in touch with our design experts for your luxury residential or commercial project." 
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-gold font-bold tracking-[0.2em] uppercase text-xs">Connect With Us</span>
          <h1 className="section-heading mt-4 mb-6">
            Let's Shape Your <span className="text-gold italic font-light">Vision</span>
          </h1>
          <p className="text-secondary-luxury text-lg leading-relaxed font-light">
            Connect with Luméra Interiors today and bring your dream home to life with premium interior design solutions.
          </p>
        </motion.div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 mb-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Details (Left Side Bento) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.1 }} 
            className="lg:col-span-5 space-y-8"
          >
            <h3 className="font-display text-2xl font-bold mb-6">Studio Information</h3>
            
            <div className="grid gap-6">
              {/* Address */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm flex items-start gap-4 hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary-luxury mb-1">Office Address</h4>
                  <p className="text-muted-luxury text-xs leading-relaxed font-light">
                    Darbhanga, Bihar – 846004, India
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm flex items-start gap-4 hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary-luxury mb-1">Phone Number</h4>
                  <p className="text-muted-luxury text-xs leading-relaxed font-light">
                    Phone: +91 86031 29409 <br />
                    WhatsApp: <a href="https://wa.me/918603129409" target="_blank" rel="noreferrer" className="text-gold font-semibold hover:underline">Chat Directly</a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm flex items-start gap-4 hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary-luxury mb-1">Email</h4>
                  <p className="text-muted-luxury text-xs leading-relaxed font-light">
                    General: <a href="mailto:bandhusrma@gmail.com" className="hover:underline text-gold">bandhusrma@gmail.com</a>
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1B1A] border border-gold/10 shadow-sm flex items-start gap-4 hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-primary-luxury mb-1">Business Hours</h4>
                  <p className="text-muted-luxury text-xs leading-relaxed font-light">
                    Monday – Saturday<br />
                    9:00 AM – 7:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Panel (Right Side Glass Bento) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 bg-white dark:bg-[#1C1B1A] rounded-[32px] p-8 md:p-10 border border-gold/10 shadow-sm relative overflow-hidden"
          >
            {isSuccess && (
              <div className="absolute inset-0 bg-white/95 dark:bg-[#1C1B1A]/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-8">
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  className="w-20 h-20 rounded-full bg-gold/15 text-gold flex items-center justify-center mb-6"
                >
                  <CheckCircle2 size={36} />
                </motion.div>
                <h3 className="font-display text-2xl font-bold mb-3 text-primary-luxury">Thank you!</h3>
                <p className="text-muted-luxury text-sm max-w-md">
                  Thank you for contacting Luméra Interiors. Our team will contact you within 24 hours and provide a customized quotation based on your requirements and budget.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)} 
                  className="button-premium mt-8 px-8 py-3 rounded-full bg-gold text-[#1C1B1A] font-bold hover:bg-gold-light hover:shadow-lg transition-all text-xs"
                >
                  Submit Another Form
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Floating Name Input */}
                <div className="relative">
                  <input
                    required
                    id="name"
                    type="text"
                    placeholder=" "
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="peer w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury"
                  />
                  <label 
                    htmlFor="name" 
                    className="absolute left-4 top-4 text-xs text-[#64748B] transition-all duration-300 origin-left pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-gold peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-[#111827] dark:peer-[&:not(:placeholder-shown)]:text-white"
                  >
                    Full Name
                  </label>
                </div>

                {/* Floating Phone Input */}
                <div className="relative">
                  <input
                    required
                    id="phone"
                    type="tel"
                    placeholder=" "
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="peer w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury"
                  />
                  <label 
                    htmlFor="phone" 
                    className="absolute left-4 top-4 text-xs text-[#64748B] transition-all duration-300 origin-left pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-gold peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-[#111827] dark:peer-[&:not(:placeholder-shown)]:text-white"
                  >
                    Phone Number
                  </label>
                </div>
              </div>
              
              {/* Floating Email Input */}
              <div className="relative">
                <input
                  required
                  id="email"
                  type="email"
                  placeholder=" "
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="peer w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury"
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-4 top-4 text-xs text-muted-luxury transition-all duration-300 origin-left pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-gold peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs"
                >
                  Email Address
                </label>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Project Type Select */}
                <div className="relative">
                  <select
                    required
                    id="projectType"
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                    className="w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 py-4.5 outline-none transition-colors text-sm text-primary-luxury appearance-none"
                  >
                    <option value="" disabled>Select project type...</option>
                    <option value="Residential - 2BHK/3BHK">Residential - 2BHK/3BHK</option>
                    <option value="Residential - Villa">Residential - Villa</option>
                    <option value="Commercial Office">Commercial Office</option>
                    <option value="Retail/Hospitality">Retail/Hospitality</option>
                    <option value="Modular Kitchen/Wardrobe">Modular Kitchen/Wardrobe</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-luxury text-xs font-bold">▼</div>
                </div>

                {/* Budget Select */}
                <div className="relative">
                  <select
                    required
                    id="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 py-4.5 outline-none transition-colors text-sm text-primary-luxury appearance-none"
                  >
                    <option value="" disabled>Select budget range...</option>
                    <option value="Basic Interior (₹50,000 – ₹2 Lakhs)">Basic Interior (₹50,000 – ₹2 Lakhs)</option>
                    <option value="Standard Interior (₹2 – ₹5 Lakhs)">Standard Interior (₹2 – ₹5 Lakhs)</option>
                    <option value="Premium Interior (₹5 – ₹10 Lakhs)">Premium Interior (₹5 – ₹10 Lakhs)</option>
                    <option value="Luxury Interior (₹10 – ₹20 Lakhs)">Luxury Interior (₹10 – ₹20 Lakhs)</option>
                    <option value="Ultra Luxury (₹20 Lakhs+)">Ultra Luxury (₹20 Lakhs+)</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted-luxury text-xs font-bold">▼</div>
                </div>
              </div>

              {/* Floating Message Textarea */}
              <div className="relative">
                <textarea
                  required
                  id="message"
                  rows={4}
                  placeholder=" "
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="peer w-full bg-charcoal/5 dark:bg-cream/5 border border-transparent focus:border-gold/30 rounded-xl px-4 pt-6 pb-2 outline-none transition-colors text-sm text-primary-luxury resize-none"
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-4 top-4 text-xs text-muted-luxury transition-all duration-300 origin-left pointer-events-none peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-gold peer-[&:not(:placeholder-shown)]:top-1.5 peer-[&:not(:placeholder-shown)]:text-xs"
                >
                  Message
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="button-premium w-full py-4 rounded-full bg-gold text-[#1C1B1A] font-bold hover:bg-gold-light hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-75"
              >
                {isSubmitting ? 'Sending...' : <>Send Message <Send size={16} /></>}
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* Styled Google Map Placeholder */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 mb-8">
        <h3 className="font-display text-xl font-bold mb-6 text-center lg:text-left">Studio Geography</h3>
        <div className="relative w-full h-80 rounded-[32px] overflow-hidden border border-gold/10 shadow-sm bg-[#1C1B1A]/80 flex flex-col items-center justify-center text-center p-8">
          {/* Static Map visual mockup */}
          <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/30 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
          
          <div className="relative z-10 max-w-md">
            <Compass size={40} className="text-gold mx-auto mb-4 animate-spin-slow" />
            <h4 className="font-display text-lg font-bold text-white mb-2">Google Map Mockup</h4>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Darbhanga, Bihar – 846004, India. Visit by appointment to inspect custom material samples.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
