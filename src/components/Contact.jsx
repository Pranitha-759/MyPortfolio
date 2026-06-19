import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Mail, Phone, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Quick validation
    if (!formData.user_name || !formData.user_email || !formData.message) {
      setStatus({ loading: false, success: false, error: 'Please fill out all required fields.' });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    // Retrieve EmailJS keys
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // FALLBACK DEMO MODE
      console.warn('EmailJS keys are missing from environment variables. Running in demo mode.');

      setTimeout(() => {
        setStatus({ loading: false, success: true, error: null });

        // Trigger confetti celebration!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        // Reset form
        setFormData({
          user_name: '',
          user_email: '',
          subject: '',
          message: ''
        });
      }, 1500);
      return;
    }

    // REAL EMAILJS SEND
    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then((result) => {
        setStatus({ loading: false, success: true, error: null });

        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });

        setFormData({
          user_name: '',
          user_email: '',
          subject: '',
          message: ''
        });
      }, (error) => {
        console.error('EmailJS Error:', error);
        setStatus({ loading: false, success: false, error: 'Failed to send message. Please try again or use direct email.' });
      });
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-slate-900 relative overflow-hidden">
      {/* Decorative Blur BG */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/5 blur-3xl rounded-full" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-violet-500/5 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Connect
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-slate-650 dark:text-slate-400">
            Let's discuss freelance opportunities, job offers, or potential open-source collaborations.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Direct Info Panel */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-gray-850/40 border border-slate-200/50 dark:border-slate-800/60 shadow-sm"
            >
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-650 dark:text-indigo-400 rounded-xl">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-450 uppercase tracking-wider">Email Me</p>
                    <a href="mailto:pranithasaripudi@gmail.com" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-455 transition-colors">
                      pranithasaripudi@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-650 dark:text-indigo-400 rounded-xl">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-450 uppercase tracking-wider">Call Me</p>
                    <a href="tel:+918919557765" className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-455 transition-colors">
                      +91 8919557765
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-650 dark:text-indigo-400 rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-450 uppercase tracking-wider">Office Location</p>
                    <p className="text-sm font-semibold text-slate-705 dark:text-slate-200">
                      Guntur, Andhra Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-400 dark:text-slate-455 uppercase tracking-wider mb-4">Social Profiles</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/Pranitha-759"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white dark:bg-gray-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-650 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-sm transition-all"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://linkedin.com/in/pranithasaripudi"
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white dark:bg-gray-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-650 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-sm transition-all"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-gray-850/40 border border-slate-200/50 dark:border-slate-800/60 shadow-sm"
            >
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-6">
                Send a Message
              </h3>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="user_name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="user_name"
                      name="user_name"
                      required
                      value={formData.user_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-slate-250 dark:border-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-600 transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="user_email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="user_email"
                      name="user_email"
                      required
                      value={formData.user_email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-slate-250 dark:border-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-600 transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-slate-250 dark:border-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-600 transition-all"
                    placeholder="Project Collaboration"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-slate-250 dark:border-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-600 transition-all resize-none"
                    placeholder="Hi Pranitha, I'd like to talk about a project..."
                  />
                </div>

                {/* Alerts */}
                {status.error && (
                  <div className="flex items-center gap-2 p-3 text-sm rounded-xl bg-red-50 dark:bg-red-950/30 text-red-650 dark:text-red-400 border border-red-200/50 dark:border-red-900/50">
                    <AlertCircle size={16} />
                    <span>{status.error}</span>
                  </div>
                )}

                {status.success && (
                  <div className="flex items-center gap-2 p-3 text-sm rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-650 dark:text-emerald-400 border border-emerald-250/50 dark:border-emerald-900/50">
                    <CheckCircle size={16} />
                    <span>Message sent successfully! Confetti triggered.</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 font-semibold text-white bg-indigo-600 hover:bg-indigo-750 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl transition-all shadow-md disabled:opacity-50"
                >
                  {status.loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
