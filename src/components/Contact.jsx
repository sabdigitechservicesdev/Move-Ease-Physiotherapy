import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, Calendar, User, FileText, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Pain Management Therapy',
    date: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const servicesList = [
    "Pain Management Therapy",
    "Orthopedic Physiotherapy",
    "Neurological Physiotherapy",
    "Sports Injury Rehabilitation",
    "Post-Surgery Rehabilitation",
    "Mobility & Strength Training"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      setError('Please fill in all required fields (Name, Phone, Date).');
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  const generateWhatsAppLink = () => {
    const text = `Hi Move Ease Physiotherapy, my name is ${encodeURIComponent(formData.name)}. I would like to book a physiotherapy session for "${encodeURIComponent(formData.service)}" on ${encodeURIComponent(formData.date)}. Here is a brief about my condition: ${encodeURIComponent(formData.message || 'N/A')}. My contact number is ${encodeURIComponent(formData.phone)}. Please confirm my slot!`;
    return `https://wa.me/919051843531?text=${text}`;
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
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
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      {/* Decorative backdrop shapes */}
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-brand-100/10 rounded-full blur-[80px] pointer-events-none"></div>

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
            APPOINTMENT BOOKING
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-900">
            Book Your Appointment <span className="text-gradient-teal">Today</span>
          </h2>
          <p className="text-slate-500 text-base sm:text-lg">
            Take the first step toward pain relief, better mobility, and long-term strength with professional care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left Column: Contact details & Map placeholder */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="lg:col-span-5 space-y-8 text-left"
          >

            {/* Info Cards Grid */}
            <div className="space-y-4">

              {/* Address */}
              <motion.div variants={fadeRight} className="flex items-start space-x-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">OUR CLINIC LOCATION</span>
                  <span className="text-sm font-bold text-slate-800 block mt-0.5">Move Ease Physiotherapy</span>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    9/1 Kshetra Chatterjee Lane, Salkia, Howrah, West Bengal 711106
                  </p>
                </div>
              </motion.div>

              {/* Phone & WhatsApp */}
              <motion.div variants={fadeRight} className="flex items-start space-x-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">CALL OR WHATSAPP</span>
                  <span className="text-sm font-bold text-slate-800 block mt-0.5">+91 9051843531</span>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    Tap to connect for rapid bookings or home visit inquiries.
                  </p>
                  <div className="flex space-x-3 mt-3">
                    <a href="tel:+919051843531" className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-100/30 px-3 py-1.5 rounded-lg">Call Now</a>
                    <a href="https://wa.me/919051843531" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">WhatsApp</a>
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={fadeRight} className="flex items-start space-x-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">EMAIL ADDRESS</span>
                  <a href="mailto:sunitajanabose@gmail.com" className="text-sm font-bold text-slate-800 hover:text-brand-600 transition-colors block mt-0.5">
                    sunitajanabose@gmail.com
                  </a>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    For business inquiries or medical records sharing.
                  </p>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div variants={fadeRight} className="flex items-start space-x-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">BUSINESS HOURS</span>
                  <span className="text-sm font-bold text-slate-800 block mt-0.5">Monday – Saturday</span>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    Open all days: 8:30 AM – 8:30 PM
                  </p>
                </div>
              </motion.div>

            </div>

            {/* Embedded Google Map Container */}
            <motion.div variants={fadeRight} className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-slate-100 shadow-premium group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.445375641267!2d88.3470719!3d22.599837899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277911fb8df2d%3A0x97120cb316b1d406!2sMove%20Ease%20Physiotherapy%20%7C%20Best%20Physiotherapist%20In%20Howrah!5e0!3m2!1sen!2sin!4v1779620113934!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

          </motion.div>

          {/* Right Column: Booking Form */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeLeft}
            className="lg:col-span-7"
          >
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-premium relative">

              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mb-6 text-left">
                Request a Treatment Session
              </h3>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 text-red-600 text-sm p-4 rounded-2xl mb-6 font-semibold text-left"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 text-left">

                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">FULL NAME *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none bg-white text-sm transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">PHONE NUMBER *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 XXXXX XXXXX"
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none bg-white text-sm transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-1.5">
                  <label htmlFor="service" className="text-xs font-bold text-slate-500 uppercase tracking-wider">SELECT SERVICE</label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none bg-white text-sm appearance-none transition-colors"
                    >
                      {servicesList.map(service => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label htmlFor="date" className="text-xs font-bold text-slate-500 uppercase tracking-wider">PREFERRED DATE *</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none bg-white text-sm transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider">BRIEF DESCRIPTION OF CONDITION</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe neck pain, joint stiffness, knee problem, post-surgery status, etc."
                    className="w-full p-4 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none bg-white text-sm transition-colors"
                  ></textarea>
                </div>

                {/* Submit button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/10 hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Request Booking</span>
                </motion.button>

              </form>

            </div>
          </motion.div>

        </div>

      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
          >
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsSubmitted(false)}></div>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 max-w-lg w-full shadow-2xl relative z-10 text-center space-y-6"
            >

              {/* Close Button */}
              <button
                onClick={() => setIsSubmitted(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Checkmark indicator */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto text-brand-500"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>

              {/* Titles */}
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-slate-900">
                  Session Requested!
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed px-2">
                  Thank you <strong className="text-slate-800">{formData.name}</strong>, we have received your booking query for <strong className="text-slate-800">{formData.service}</strong> on {formData.date}.
                </p>
              </div>

              {/* Sync guidelines */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left text-xs text-slate-500 leading-normal space-y-2">
                <span className="block font-bold text-slate-700">What happens next?</span>
                <p>1. Our expert staff will call you shortly to align on exact hours.</p>
                <p>2. To skip the wait and schedule instantly, click the WhatsApp button below to sync details with us.</p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Confirm on WhatsApp</span>
                </a>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="w-full py-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 text-slate-700 font-bold text-sm transition-colors"
                >
                  Back to Website
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
