import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, CalendarCheck, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const LINKS = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Design Styles', path: '/design-styles' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-3 bg-white/80 dark:bg-[#111827]/85 backdrop-blur-[20px] border-b border-[#0F172A]/10 dark:border-white/10 shadow-sm' 
          : 'py-5 bg-white/10 dark:bg-white/5 backdrop-blur-[20px] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link 
          to="/" 
          className={`font-display text-2xl font-bold tracking-tight transition-colors duration-300 ${
            location.pathname === '/' && !scrolled ? 'text-white' : 'text-[#111827] dark:text-white'
          }`}
        >
          LUMÉRA <span className="text-gold">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-6">
          {LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`navbar-link-premium tracking-wide hover:text-[#D4AF37] transition-colors pb-1 ${
                location.pathname === link.path 
                  ? 'text-[#D4AF37] active' 
                  : location.pathname === '/' && !scrolled
                  ? 'text-white'
                  : 'text-[#111827] dark:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/book-consultation"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold text-charcoal text-sm font-bold hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-lg shadow-gold/20"
          >
            <CalendarCheck size={16} /> Free Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`xl:hidden p-2 transition-colors duration-300 ${
            location.pathname === '/' && !scrolled ? 'text-white' : 'text-charcoal dark:text-cream'
          }`} 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white/95 dark:bg-charcoal/95 backdrop-blur-xl border-b border-gold/10 shadow-2xl py-6 px-6 xl:hidden flex flex-col gap-4 h-screen overflow-y-auto"
          >
            {LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-display font-medium text-charcoal dark:text-cream hover:text-gold transition border-b border-gold/10 pb-2"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 flex flex-col gap-4">
              <Link
                to="/book-consultation"
                className="w-full px-5 py-3 rounded-full bg-gold text-charcoal text-center font-bold hover:bg-gold-light transition flex justify-center items-center gap-2"
              >
                <CalendarCheck size={18} /> Book Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
