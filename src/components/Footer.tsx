import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1120] text-white pt-20 pb-10 border-t border-gold/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.015] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-white text-3xl font-extrabold tracking-tight mb-6 inline-block">
              LUMÉRA <span className="text-[#D4AF37]">.</span>
            </Link>
            <p className="text-[rgba(255,255,255,0.85)] text-sm leading-relaxed mb-6">
              Award-winning interior architecture firm specializing in bespoke luxury residential and commercial spaces globally.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/design___216/" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://www.instagram.com/design___216/" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/design___216/" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all">
                <Twitter size={18} />
              </a>
              <a href="https://www.linkedin.com/in/bandhu-sharma-87bb1634a/" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-[rgba(255,255,255,0.85)]">
              <li><Link to="/about" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">About Us</Link></li>
              <li><Link to="/portfolio" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Portfolio</Link></li>
              <li><Link to="/services" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Services</Link></li>
              <li><Link to="/design-styles" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Design Styles</Link></li>
              <li><Link to="/pricing" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Pricing</Link></li>
              <li><Link to="/blog" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Journal</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-white">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Darbhanga, Bihar – 846004, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#D4AF37] shrink-0" />
                <span>+91 86031 29409</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#D4AF37] shrink-0" />
                <a href="mailto:bandhusrma@gmail.com" className="hover:underline">bandhusrma@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-[#D4AF37] shrink-0" />
                <span>Mon – Sat | 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-[rgba(255,255,255,0.85)] text-sm mb-4">Subscribe to receive design insights and exclusive updates.</p>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
              <input
                type="email"
                placeholder="Your email address"
                required
                className="w-full bg-cream/5 border border-cream/10 rounded-lg px-4 py-2 outline-none focus:border-gold/50 text-sm text-white placeholder:text-[#64748B]"
              />
              <button type="submit" className="px-4 py-2 bg-gold text-charcoal font-bold rounded-lg hover:bg-gold-light transition-colors text-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[rgba(255,255,255,0.85)]">
          <p>&copy; {currentYear} Lumera Interiors. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-[rgba(255,255,255,0.85)] hover:text-[#D4AF37] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
