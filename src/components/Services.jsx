import React from 'react';
import { Activity, Bone, Brain, Trophy, ShieldPlus, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    {
      icon: <Activity className="w-6 h-6 text-brand-600" />,
      title: "Pain Management Therapy",
      desc: "Effective physiotherapy treatments for chronic neck pain, lower back pain, shoulder stiffness, knee discomfort, joint issues, and general muscle stress.",
      bullets: ["Neck & Cervical Care", "Chronic Back Support", "Joint & Arthritis Relief"],
    },
    {
      icon: <Bone className="w-6 h-6 text-brand-600" />,
      title: "Orthopedic Physiotherapy",
      desc: "Comprehensive rehabilitation programs for post-fracture recovery, severe joint stiffness, arthritis flareups, ligament injuries, and muscle tears.",
      bullets: ["Post-Fracture Recovery", "Joint Stiffness Relief", "Arthritic Stiffness Care"],
    },
    {
      icon: <Brain className="w-6 h-6 text-brand-600" />,
      title: "Neurological Physiotherapy",
      desc: "Structured, repetitive therapy programs designed to improve muscular movement, spatial balance, and neuromuscular function in neurological conditions.",
      bullets: ["Stroke Rehabilitation", "Balance & Coordination", "Neuromuscular Therapy"],
    },
    {
      icon: <Trophy className="w-6 h-6 text-brand-600" />,
      title: "Sports Injury Rehabilitation",
      desc: "Professional sports medicine and rehab support for acute sprains, muscle strains, hamstring/ligament tears, and physical conditioning programs.",
      bullets: ["Sprains & Strains Care", "Return-to-Sport Drills", "Ligament Tear Recovery"],
    },
    {
      icon: <ShieldPlus className="w-6 h-6 text-brand-600" />,
      title: "Post-Surgery Rehabilitation",
      desc: "Highly structured physiotherapy routines custom-designed to safely assist recovery, restore movement, and reduce surgical scarring.",
      bullets: ["Post-Op Cardiac Rehab", "Joint Replacement Care", "Scar Tissue Release"],
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-brand-600" />,
      title: "Mobility & Strength Training",
      desc: "Customized core exercises and active therapy sessions to boost overall flexibility, physical strength, posture correction, and range of motion.",
      bullets: ["Posture Correction", "Active Core Conditioning", "Flexibility Enhancement"],
    },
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
    <section id="services" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      {/* Slow floating animated backdrop circles */}
      <div className="absolute top-1/4 -right-36 w-96 h-96 bg-accent-100/20 rounded-full blur-[95px] animate-float-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-36 w-96 h-96 bg-brand-100/30 rounded-full blur-[95px] animate-float-slow pointer-events-none"></div>

      {/* Decorative Drifting Medical Symbols */}
      <div className="absolute top-12 left-12 text-brand-500/5 select-none pointer-events-none animate-float-slow">
        <Activity className="w-24 h-24 stroke-[0.5]" />
      </div>
      <div className="absolute bottom-20 right-16 text-brand-500/5 select-none pointer-events-none animate-spin-slow">
        <ShieldPlus className="w-28 h-28 stroke-[0.3]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full inline-block">
            OUR SPECIALIZATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">
            Professional Physiotherapy <span className="text-gradient-teal">Services We Provide</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
            We provide targeted, hands-on therapies designed to target the source of your physical limitations and accelerate long-term healing.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div 
              variants={fadeUp}
              key={i} 
              whileHover={{ y: -10, scale: 1.02, rotate: i % 2 === 0 ? 0.3 : -0.3 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="premium-card p-8 border-glow-hover flex flex-col justify-between group h-full"
            >
              <div className="space-y-6">
                {/* Icon Container */}
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3 text-left">
                  <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-brand-700 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                {/* Sub Features Checklist */}
                <ul className="space-y-2 text-left pt-2">
                  {service.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-400"></div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card CTA */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex justify-start">
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-600 hover:text-brand-700 group/link"
                >
                  <span>Book Therapy Sessions</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
