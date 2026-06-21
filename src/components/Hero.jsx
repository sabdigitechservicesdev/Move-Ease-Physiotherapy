import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Activity, Bone, Brain, Heart, Shield, Sparkles, Zap } from 'lucide-react';
import heroVid from '../assets/hero-vid.mp4';
import heroVidSm from '../assets/hero-vid-sm.mp4';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 120, damping: 20 } },
  };

  const keywords = [
    { name: "Pain Management", icon: Activity, color: "bg-red-100 text-red-700" },
    { name: "Sports Rehab", icon: Zap, color: "bg-orange-100 text-orange-700" },
    { name: "Orthopedic Care", icon: Bone, color: "bg-blue-100 text-blue-700" },
    { name: "Neuro Rehab", icon: Brain, color: "bg-purple-100 text-purple-700" },
    { name: "Geriatric Care", icon: Heart, color: "bg-pink-100 text-pink-700" },
    { name: "Injury Prevention", icon: Shield, color: "bg-green-100 text-green-700" },
  ];

  return (
    <section id="home" className="relative min-h-screen md:h-screen flex items-end md:items-center overflow-hidden">

      {/* Background Video - Mobile Responsive */}
      <div className="absolute inset-0 w-full h-full z-0">
        {/* Desktop Video - hidden on mobile */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hidden md:block w-full h-full object-cover"
        >
          <source src={heroVid} type="video/mp4" />
        </video>

        {/* Mobile Video - visible only on mobile */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="block md:hidden w-full h-full -mt-16 object-fill"
        >
          <source src={heroVidSm} type="video/mp4" />
        </video>

        {/* Improved overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white via-white/30 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* Content Box - Bottom on mobile, left-center on desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full md:max-w-md lg:max-w-xl space-y-3 md:space-y-4 pb-4 md:pb-0 md:mb-0"
        >
          {/* Main Content Box - Smaller on mobile */}
          <div className="bg-white/90 md:bg-white/80 backdrop-blur-lg border border-white/40 shadow-2xl rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-8 space-y-2 md:space-y-5">

            {/* Top badge - Smaller on mobile */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-1.5 md:space-x-2 bg-brand-50/90 backdrop-blur-sm px-2 md:px-3 py-1 md:py-1.5 rounded-full border border-brand-200 shadow-sm">
              <span className="flex h-1 w-1 md:h-1.5 md:w-1.5">
                <span className="animate-ping absolute inline-flex h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-brand-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1 w-1 md:h-1.5 md:w-1.5 bg-brand-600"></span>
              </span>
              <span className="text-[8px] md:text-[10px] font-bold text-brand-700 tracking-wider uppercase">Howrah's Premier Physiotherapy</span>
            </motion.div>

            {/* Typography - Smaller on mobile */}
            <div className="space-y-1 md:space-y-3 text-left">
              <motion.h1 variants={itemVariants} className="text-xl sm:text-2xl md:text-5xl lg:text-5xl font-display font-extrabold text-slate-900 leading-[1.2] tracking-tight">
                Move <span className="text-brand-600">Freely.</span> <br />
                Live <span className="text-brand-600">Fully.</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed font-medium">
                Expert clinical care for pain relief, orthopedic rehabilitation, and neurological recovery. We bring movement back to your life.
              </motion.p>
            </div>

            {/* Action Buttons - Smaller on mobile */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-2 md:gap-3 pt-0.5 md:pt-1">
              <a
                href="#contact"
                className="w-full sm:w-auto px-3 md:px-6 py-1.5 md:py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs md:text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-1.5 md:space-x-2"
              >
                <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5" />
                <span>Book Appointment</span>
              </a>
              <a
                href="#services"
                className="w-full sm:w-auto px-3 md:px-6 py-1.5 md:py-2.5 rounded-lg bg-white/90 hover:bg-white border border-slate-200 hover:border-brand-600 hover:text-brand-600 text-slate-700 font-semibold text-xs md:text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center group"
              >
                <span>View Services</span>
                <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5 ml-1 md:ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Quick stats - Smaller on mobile */}
            <motion.div variants={itemVariants} className="pt-2 md:pt-3 flex items-center gap-3 md:gap-6 border-t border-slate-200/50">
              <div className="flex flex-col items-start space-y-0 md:space-y-0.5">
                <span className="text-base md:text-2xl font-display font-bold text-slate-900">12+</span>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">Years Experience</span>
              </div>
              <div className="w-px h-5 md:h-8 bg-slate-300/50"></div>
              <div className="flex flex-col items-start space-y-0 md:space-y-0.5">
                <span className="text-base md:text-2xl font-display font-bold text-slate-900">10k+</span>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">Patients Visited</span>
              </div>
            </motion.div>
          </div>

          {/* Keywords Block - Smaller on mobile */}
          <motion.div
            variants={itemVariants}
            className="bg-white/70 md:bg-white/60 backdrop-blur-md border border-white/40 shadow-lg rounded-xl p-2.5 sm:p-3 md:p-5"
          >
            <div className="flex flex-wrap items-center justify-start gap-1.5 sm:gap-2 md:gap-3">
              {keywords.map((keyword, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className={`inline-flex items-center gap-1 md:gap-1.5 px-1.5 md:px-2.5 py-1 md:py-1.5 rounded-full ${keyword.color} shadow-sm cursor-default`}
                >
                  <keyword.icon className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  <span className="text-[8px] md:text-[10px] font-semibold tracking-wide">{keyword.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}