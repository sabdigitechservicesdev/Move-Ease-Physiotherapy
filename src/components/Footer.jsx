import React from 'react';
import { Activity, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Clinic', href: '#about' },
    { name: 'Physio Services', href: '#services' },
    { name: 'Our Advantages', href: '#why-choose-us' },
    { name: 'Areas We Serve', href: '#areas-served' },
    { name: 'Book Appointment', href: '#contact' },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 relative overflow-hidden">
      {/* Subtle bottom radial flare */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-800"
        >

          {/* Logo & Bio Column */}
          <motion.div variants={fadeUp} className="md:col-span-5 space-y-5 text-left">
            <a href="#" className="flex items-center space-x-2 group">
              <div className="w-12 h-12 rounded-full bg-white border border-slate-700/80 flex items-center justify-center overflow-hidden p-1 shadow-md">
                <img
                  src="/logo.png"
                  alt="Move Ease Physiotherapy Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block leading-none">
                  Move Ease
                </span>
                <span className="text-[9px] font-bold tracking-wider text-brand-400 uppercase">
                  Physiotherapy
                </span>
              </div>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Providing professional physiotherapy treatment and physical rehabilitation in Howrah. We focus on recovering movement, relieving pain, and improving quality of life.
            </p>
            {/* Quick credentials badge */}
            <div className="inline-flex items-center space-x-2 bg-slate-800/60 border border-slate-800 px-3.5 py-1.5 rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs text-slate-300 font-semibold uppercase tracking-wide">Clinic & Home Visits Available</span>
            </div>
          </motion.div>

          {/* Navigation Links Column */}
          <motion.div variants={fadeUp} className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-brand-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Contact Column */}
          <motion.div variants={fadeUp} className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Contact Details
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                <span className="leading-tight text-slate-400">
                  9/1 Kshetra Chatterjee Lane, Salkia, Howrah, WB 711106
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                <a href="tel:+919051843531" className="hover:text-brand-400 transition-colors">
                  +91 9051843531
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                <a href="mailto:sunitajanabose@gmail.com" className="hover:text-brand-400 transition-colors">
                  sunitajanabose@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-brand-500 shrink-0" />
                <span>Mon - Sun: 8:30 AM – 8:30 PM</span>
              </li>
            </ul>
          </motion.div>

        </motion.div>

        {/* Bottom Bar: Copyright and SEO anchor */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs space-y-4 md:space-y-0 text-slate-500"
        >
          <p className="text-center md:text-left leading-normal">
            &copy; {currentYear} Move Ease Physiotherapy. All Rights Reserved. <br className="sm:hidden" />
            <span className="text-slate-600 font-semibold">Best Physiotherapist Clinic In Howrah.</span>
            <br />
            <span>Developed & Maintained by <a href="https://www.sabdigitech.in/" target="_blank" rel="noopener noreferrer" className="text-slate-600 font-semibold hover:text-slate-800 underline">SAB Digitech Services</a></span>
          </p>
          <div className="flex space-x-6 font-semibold">
            <a href="#about" className="hover:text-slate-400">About</a>
            <a href="#services" className="hover:text-slate-400">Services</a>
            <a href="#contact" className="hover:text-slate-400">Book Slot</a>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
