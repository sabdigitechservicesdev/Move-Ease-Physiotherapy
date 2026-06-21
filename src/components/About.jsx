import React from 'react';
import { Heart, HeartHandshake, Compass, ArrowRight, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const stats = [
    {
      icon: <Award className="w-6 h-6 text-brand-600" />,
      value: "12+ Years",
      label: "Clinical Experience",
      desc: "Providing expert physiotherapy care since 2014.",
    },
    {
      icon: <Users className="w-6 h-6 text-brand-600" />,
      value: "10k+",
      label: "Patients Visited",
      desc: "Trusted by thousands for physical rehabilitation.",
    },
    {
      icon: <Compass className="w-6 h-6 text-brand-600" />,
      value: "Central Clinic",
      label: "Lakhotia medical golabari Medico salkia, Howrah",
      desc: "Easy access clinic with home visit option.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Slow floating animated backdrop circles */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-brand-100/30 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-36 w-96 h-96 bg-accent-100/20 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Stat Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                variants={fadeUp}
                key={i}
                whileHover={{ y: -8, scale: 1.02, rotate: i % 2 === 0 ? 0.5 : -0.5 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="premium-card p-6 border-glow-hover flex items-start space-x-4 text-left"
              >
                <div className="p-3 bg-brand-50 rounded-xl shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <span className="block font-display font-extrabold text-2xl text-brand-700 leading-none">
                    {stat.value}
                  </span>
                  <span className="block font-semibold text-slate-800 text-sm mt-1">
                    {stat.label}
                  </span>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Narrative content */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <motion.div variants={fadeUp} className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                WHO WE ARE
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                Dedicated to Restoration, <br />
                <span className="text-gradient-teal">Committed to Your Recovery</span>
              </h2>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                At <strong className="text-slate-900 font-semibold">Move Ease Physiotherapy</strong>, we are committed to providing highly effective physiotherapy treatments and physical rehabilitation services in Salkia, Howrah. Our primary goal is to empower patients to recover from debilitating pain, muscle stiffness, structural injuries, and mobility restrictions through empathetic, professional, and personalized care.
              </p>
              <p>
                We focus on restoring physical movement, relieving discomfort, accelerating natural healing, and aiding our patients to comfortably return to their everyday work, hobbies, and sports. Whether you are recovering from a recent sports injury, orthopedic surgery, chronic joint paint, or complex neurological mobility problems, our therapy programs are specifically structured around your recovery.
              </p>
            </motion.div>

            {/* Bottom check list */}
            <motion.div variants={fadeUp} className="pt-4 flex flex-wrap gap-x-6 gap-y-2.5">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span className="text-sm font-semibold text-slate-700">Experienced Care</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span className="text-sm font-semibold text-slate-700">Advanced Techniques</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span className="text-sm font-semibold text-slate-700">Progressive Workouts</span>
              </div>
            </motion.div>

            {/* Interactive navigation callout */}
            <motion.div variants={fadeUp} className="pt-6">
              <a
                href="#services"
                className="inline-flex items-center space-x-2 text-brand-600 hover:text-brand-700 font-bold text-sm group"
              >
                <span>Discover our physiotherapy programs</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
