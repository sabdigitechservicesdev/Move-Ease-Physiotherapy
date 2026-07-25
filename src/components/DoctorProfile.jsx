import React from 'react';
import { Award, CheckCircle2, BriefcaseMedical } from 'lucide-react';
import { motion } from 'framer-motion';
import doctor from "../assets/doctor.jpeg"

export default function DoctorProfile() {
  const specialties = [
    "Joint Mobilization & Spinal Manipulation Specialist",
    "Dry Needle Therapy",
    "Kinesio Taping & Myofascial Release Practitioner",
    "Back Pain Treatment",
    "Neck & Shoulder Therapy",
    "Knee Pain Care",
    "Sports Injury Rehab",
    "Home Visit Available"
  ];

  const experience = [
    "Former  Senior Physiotherapist at ILS Hospital Howrah",
    "Former  Senior Resident Physiotherapist at Portea Medical",
    "Former  Junior Physiotherapist at Shree Vishudhanand Hospital",
    "Former  Internee at Shishu Mangal Hospital (RKMSP)"
  ];

  const fadeRight = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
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
    <section id="doctor-profile" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Doctor Image */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeRight}
            className="lg:col-span-5 flex justify-center lg:justify-end relative"
          >
            {/* Background accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-100 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              {/* Note: User must ensure doctor.jpeg is placed in the public folder */}
              <img
                src={doctor}
                alt="Dr. Sunita Jana Bose (PT)"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback if image is missing so layout doesn't break during dev
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25' viewBox='0 0 400 500'%3E%3Crect width='400' height='500' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='20' fill='%2394a3b8' text-anchor='middle' dy='.3em'%3EDoctor Image (doctor.jpeg)%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>
            {/* Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute bottom-6 left-0 lg:-left-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-3 border border-slate-100"
            >
              <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center text-brand-600">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-display font-bold text-slate-900 text-sm">MIAP Certified</span>
                <span className="block text-xs text-slate-500 font-medium">L-49484</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Info */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:col-span-7 space-y-8 text-left"
          >
            <motion.div variants={fadeLeft} className="space-y-2">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                MEET YOUR PHYSIOTHERAPIST
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">
                Dr. Sunita Jana Bose <span className="text-xl font-medium text-slate-500">(PT)</span>
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
                <p className="text-brand-600 font-semibold text-lg leading-none">
                  BPT (WBUHS) | MPT (MSK & Sports)
                </p>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200 shadow-sm">
                  12+ Years Experience
                </span>
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div variants={fadeLeft} className="bg-slate-50 border border-slate-100 rounded-2xl p-6">
              <h3 className="flex items-center text-slate-900 font-bold text-lg mb-4">
                <BriefcaseMedical className="w-5 h-5 mr-2 text-brand-500" />
                Professional Experience
              </h3>
              <ul className="space-y-3">
                {experience.map((exp, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 mr-3 shrink-0"></span>
                    <span className="text-slate-700 text-sm md:text-base">{exp}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Specialties */}
            <motion.div variants={fadeLeft}>
              <h3 className="text-slate-900 font-bold text-lg mb-4">Specialties & Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                {specialties.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 font-medium text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
