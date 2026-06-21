import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Activity } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Areas Served', href: '#areas-served' },
    { name: 'Book Appointment', href: '#contact' },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-400 via-brand-500 to-emerald-500 origin-[0%] z-[100]"
        style={{ scaleX }}
      />
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'
          }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className={`glass-nav rounded-2xl md:rounded-full px-6 py-3 transition-all duration-300 shadow-2xl ${isScrolled ? 'shadow-premium' : 'bg-white/90 border-transparent'
          }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2 group">
              <div className="w-14 h-14 rounded-full bg-white border border-slate-200/80 flex items-center justify-center overflow-hidden shadow-glow p-1.5 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/logo.png"
                  alt="Move Ease Physiotherapy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight block leading-none text-slate-900">
                  Move Ease
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-brand-600 uppercase">
                  Physiotherapy
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-medium text-slate-600 hover:text-brand-600 text-sm transition-colors duration-200 relative group py-1"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              <a
                href="tel:+919051843531"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-full border border-slate-200 hover:border-brand-300 bg-slate-50 hover:bg-brand-50/50 text-slate-700 hover:text-brand-600 font-semibold text-xs tracking-wide transition-all duration-200"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>CALL NOW</span>
              </a>
              <a
                href="https://wa.me/919051843531?text=Hi%2C%20I%27d%20like%20to%20book%20a%20physiotherapy%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs tracking-wide shadow-md shadow-emerald-500/10 hover:scale-105 transition-all duration-200"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
                <span>WHATSAPP</span>
              </a>
            </div>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-brand-600 hover:bg-slate-50 transition-colors duration-200 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-40"
          >
            {/* Backdrop overlay */}
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>

            {/* Navigation panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 shadow-2xl border-l border-slate-100/50 flex flex-col"
            >
              <div className="flex justify-end mb-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-slate-600 hover:text-brand-600 hover:bg-slate-50 transition-colors duration-200 focus:outline-none"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-medium text-slate-700 hover:text-brand-600 text-base py-1 transition-colors duration-200 border-b border-slate-50"
                  >
                    {link.name}
                  </a>
                ))}

                {/* Mobile CTAs */}
                <div className="flex flex-col space-y-2 pt-4 border-t border-slate-100">
                  <a
                    href="tel:+919051843531"
                    className="flex items-center justify-center space-x-2 w-full py-3 rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 font-semibold text-sm transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="https://wa.me/919051843531?text=Hi%2C%20I%27d%20like%20to%20book%20a%20physiotherapy%20appointment."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full py-3 rounded-2xl bg-emerald-500 text-white font-semibold text-sm shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
}
