import React from 'react';
import { ShieldCheck, UserCheck, Star, Users, Check, X, Clock, MapPin, Award, Syringe, Scissors } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const coreValues = [
    {
      icon: <UserCheck className="w-5 h-5 text-brand-600" />,
      title: "12+ Years of Clinical Expertise",
      desc: "Receive highly professional treatments guided by over 12 years of clinical expertise and advanced anatomical knowledge.",
    },
    {
      icon: <Star className="w-5 h-5 text-brand-600" />,
      title: "Personalized Treatment Plans",
      desc: "Every therapy program is built around your individual goals, physical abilities, and exact diagnosis.",
    },
    {
      icon: <Users className="w-5 h-5 text-brand-600" />,
      title: "Patient-Focused Approach",
      desc: "We focus on individual attention, detailed consultations, and progress monitoring at every stage.",
    },
  ];

  // Certified credentials data
  const certifications = [
    "Certified Myofascial Release Practitioner",
    "Certified Dry Needling Therapist",
    "Certified Integrated Taping Therapist",
    "Certified Spinal Manual Therapist (Level-1)"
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
    <section id="why-choose-us" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Slow floating animated backdrop circles */}
      <div className="absolute top-1/3 -right-36 w-96 h-96 bg-brand-100/20 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>
      <div className="absolute bottom-1/3 -left-36 w-96 h-96 bg-accent-100/15 rounded-full blur-[90px] animate-float-slow pointer-events-none"></div>

      {/* Decorative background icons */}
      <div className="absolute top-20 right-20 text-brand-500/5 select-none pointer-events-none animate-spin-slow">
        <ShieldCheck className="w-24 h-24 stroke-[0.4]" />
      </div>
      <div className="absolute bottom-40 left-20 text-brand-500/5 select-none pointer-events-none animate-float-slow">
        <UserCheck className="w-20 h-20 stroke-[0.4]" />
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
            THE MOVE EASE ADVANTAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
            Why Patients Choose <span className="text-gradient-teal">Move Ease Physiotherapy</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            We don't believe in generic one-size-fits-all treatments. We provide premium clinical healing built strictly around you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Premium Comparison Table */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="lg:col-span-6 space-y-6"
          >
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl text-left border border-slate-800 relative overflow-hidden">
              {/* Background gradient flares */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full blur-[60px] pointer-events-none"></div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-6">
                Clinical Care Comparison
              </h3>

              <div className="space-y-4">
                {/* Headers */}
                <div className="grid grid-cols-12 gap-2 pb-3 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <div className="col-span-6">SERVICE DETAIL</div>
                  <div className="col-span-3 text-center text-brand-400">MOVE EASE</div>
                  <div className="col-span-3 text-center">STANDARD</div>
                </div>

                {/* Row 1 */}
                <div className="grid grid-cols-12 gap-2 py-1 items-center border-b border-slate-800/40 text-sm">
                  <div className="col-span-6 text-slate-300 font-medium">Personalized Assessment</div>
                  <div className="col-span-3 flex justify-center text-emerald-400"><Check className="w-5 h-5" /></div>
                  <div className="col-span-3 flex justify-center text-slate-500"><X className="w-4 h-4" /></div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-12 gap-2 py-1 items-center border-b border-slate-800/40 text-sm">
                  <div className="col-span-6 text-slate-300 font-medium">Hands-On Care Duration</div>
                  <div className="col-span-3 flex justify-center text-emerald-400 font-bold text-xs">100% Focused</div>
                  <div className="col-span-3 flex justify-center text-slate-400 text-xs">Brief/Shared</div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-12 gap-2 py-1 items-center border-b border-slate-800/40 text-sm">
                  <div className="col-span-6 text-slate-300 font-medium">Progress Tracking Charts</div>
                  <div className="col-span-3 flex justify-center text-emerald-400"><Check className="w-5 h-5" /></div>
                  <div className="col-span-3 flex justify-center text-slate-500"><X className="w-4 h-4" /></div>
                </div>

                {/* Row 4 */}
                <div className="grid grid-cols-12 gap-2 py-1 items-center border-b border-slate-800/40 text-sm">
                  <div className="col-span-6 text-slate-300 font-medium">Flexible 12-Hour Timing</div>
                  <div className="col-span-3 flex justify-center text-emerald-400"><Check className="w-5 h-5" /></div>
                  <div className="col-span-3 flex justify-center text-slate-500"><X className="w-4 h-4" /></div>
                </div>

                {/* Row 5 */}
                <div className="grid grid-cols-12 gap-2 py-1 items-center text-sm">
                  <div className="col-span-6 text-slate-300 font-medium">Post-Therapy Exercise Guides</div>
                  <div className="col-span-3 flex justify-center text-emerald-400"><Check className="w-5 h-5" /></div>
                  <div className="col-span-3 flex justify-center text-slate-500"><X className="w-4 h-4" /></div>
                </div>
              </div>

              {/* Clinic Callout Info banner */}
              <div className="mt-8 bg-brand-950/60 border border-brand-900 rounded-2xl p-4 flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs shrink-0 font-bold">✓</div>
                <p className="text-xs text-slate-300 leading-normal">
                  Our patients experience a notable reduction in chronic pain and joint stiffness within the first 3 sessions of structured physiotherapy.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Values list stack + Certifications */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-6 space-y-8 text-left"
          >
            {/* Certifications Badge Section */}
            <motion.div variants={fadeUp} className="bg-gradient-to-br from-brand-50 to-emerald-50/50 rounded-3xl p-6 sm:p-7 border border-brand-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-brand-600" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700">Clinical Certifications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-white/70 backdrop-blur-sm rounded-xl px-3.5 py-2.5 border border-white/80 shadow-sm">
                    <span className="text-emerald-500 font-bold text-sm shrink-0 mt-0.5">✅</span>
                    <span className="text-xs font-medium text-slate-700 leading-tight">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Core Values */}
            {coreValues.map((value, i) => (
              <motion.div variants={fadeUp} key={i} className="flex space-x-4 items-start group">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {value.icon}
                  </div>
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-lg text-slate-900 group-hover:text-brand-600 transition-colors duration-200">
                    {value.title}
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Specialized Therapy in Action Gallery - UPDATED with separate sections */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-20 pt-16 border-t border-slate-100 text-left"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1.5 rounded-full inline-block">
                CLINICAL EXCELLENCE IN ACTION
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 leading-tight">
                Advanced Treatment Techniques
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Our treatment plans leverage modern physiotherapy methodologies, combining expert hands-on joint mobilization with advanced tissue releases.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start space-x-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0"></div>
                  <div>
                    <span className="block font-bold text-slate-900 text-sm">Joint Mobilization & Spinal Manipulation</span>
                    <span className="text-xs text-slate-500">Restores natural alignment, joint lubrication, and pain-free range of motion.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></div>
                  <div>
                    <span className="block font-bold text-slate-900 text-sm">Dry Needle Therapy</span>
                    <span className="text-xs text-slate-500">Targeted trigger point release using sterile acupuncture needles to relieve deep muscle knots and chronic pain.</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0"></div>
                  <div>
                    <span className="block font-bold text-slate-900 text-sm">Myofascial Taping</span>
                    <span className="text-xs text-slate-500">Kinesio taping techniques to support muscles, reduce inflammation, and enhance recovery without restricting movement.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="relative group overflow-hidden rounded-3xl shadow-xl aspect-square bg-slate-100 border-4 border-white">
                <img
                  src="/therapy_session.png"
                  alt="Joint Mobilization Therapy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent flex flex-col justify-end p-5">
                  <span className="text-white font-display font-bold text-lg">Joint Mobilization</span>
                  <span className="text-slate-300 text-xs mt-0.5">Manual adjustment specialist</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-3xl shadow-xl aspect-square bg-slate-100 border-4 border-white">
                <img
                  src="/dry_needle_therapy.png"
                  alt="Dry Needle Therapy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent flex flex-col justify-end p-5">
                  <span className="text-white font-display font-bold text-lg">Dry Needle</span>
                  <span className="text-slate-300 text-xs mt-0.5">Trigger point release</span>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-3xl shadow-xl aspect-square bg-slate-100 border-4 border-white">
                <img
                  src="/myofascial_taping.png"
                  alt="Myofascial Taping"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent flex flex-col justify-end p-5">
                  <span className="text-white font-display font-bold text-lg">Myofascial Taping</span>
                  <span className="text-slate-300 text-xs mt-0.5">Kinesio support & recovery</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}