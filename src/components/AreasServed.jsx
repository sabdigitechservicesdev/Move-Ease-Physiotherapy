import React from 'react';
import { MapPin, ShieldAlert, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AreasServed() {
  const areas = [
    { name: "Salkia", sub: "Clinic Location & Home Visits" },
    { name: "Howrah", sub: "District Hub & Outpatient Care" },
    { name: "Golabari", sub: "Home Physiotherapy Sessions" },
    { name: "Liluah", sub: "Post-op & Orthopedic Visits" },
    { name: "Kadamtala", sub: "Geriatric & Stroke Support" },
    { name: "Shibpur", sub: "Sports Rehabilitation Support" },
    { name: "Belur", sub: "Therapeutic Rehab Visits" },
    { name: "Bally", sub: "Neuromuscular & Joint Therapy" },
    { name: "Nearby Areas", sub: "Serving Adjoining Sectors" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="areas-served" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Slow floating animated backdrop circles */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-brand-100/20 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-accent-100/20 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>

      {/* Decorative background icons */}
      <div className="absolute top-16 right-16 text-brand-500/5 select-none pointer-events-none animate-float-slow">
        <Compass className="w-24 h-24 stroke-[0.4]" />
      </div>
      <div className="absolute bottom-24 left-16 text-brand-500/5 select-none pointer-events-none animate-spin-slow">
        <MapPin className="w-20 h-20 stroke-[0.4]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title block */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full inline-block">
            GEOGRAPHIC COVERAGE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">
            Physiotherapy Services <span className="text-gradient-teal">Areas We Serve</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            We provide convenient professional clinical sessions and custom home-visit therapies across major areas of Howrah.
          </p>
        </motion.div>

        {/* Location Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {areas.map((area, i) => (
            <motion.div 
              variants={fadeUp}
              key={i} 
              whileHover={{ y: -8, scale: 1.02, rotate: i % 2 === 0 ? 0.4 : -0.4 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="premium-card p-6 border-glow-hover flex items-center space-x-4 text-left"
            >
              {/* Map pin with animated pulse background on hover */}
              <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0 group hover:bg-brand-500 transition-colors duration-300">
                <MapPin className="w-5 h-5 text-brand-600 transition-transform duration-300 group-hover:scale-110 group-hover:text-white" />
              </div>
              
              <div>
                <span className="block font-display font-extrabold text-lg text-slate-900">
                  {area.name}
                </span>
                {/* <span className="text-xs font-semibold text-brand-600 tracking-wide block mt-0.5">
                  {area.sub}
                </span> */}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Home visit disclaimer card */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-12 max-w-4xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-premium flex flex-col sm:flex-row items-center justify-between text-left gap-6"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-accent-50 flex items-center justify-center shrink-0 text-accent-600">
              <Compass className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-lg text-slate-900">
                Can't travel to Salkia, Howrah?
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
                Don't let mobility restrict your health. We arrange specialized home visit sessions with the same high-quality orthopedic, neurological, and pain management care.
              </p>
            </div>
          </div>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md transition-all shrink-0 text-center"
          >
            Inquire for Home Visits
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
