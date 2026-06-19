import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle2, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft and LinkedIn',
    date: 'September 2024',
    link: 'https://www.linkedin.com/learning/paths/career-essentials-in-generative-ai-by-microsoft-and-linkedin',
    badge: '🧠',
    color: 'from-violet-500/10 to-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
  },
  {
    title: 'MongoDB Certified Associate Developer',
    issuer: 'MongoDB, Inc.',
    date: 'May 2024',
    link: 'https://learn.mongodb.com/',
    badge: '🍃',
    color: 'from-emerald-500/10 to-teal-500/10 text-emerald-655 dark:text-emerald-400 border-emerald-500/20'
  },
  {
    title: 'Internship completion as Front-End Developer',
    issuer: 'IBM Edunet Foundation',
    date: 'December 2023',
    link: 'https://edunetfoundation.org/',
    badge: '💻',
    color: 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20'
  },
  {
    title: 'Internship completion as Android Developer',
    issuer: 'Google Developers and AICTE',
    date: 'June 2023',
    link: 'https://developer.android.com/',
    badge: '📱',
    color: 'from-green-500/10 to-lime-500/10 text-green-600 dark:text-green-450 border-green-500/20'
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-gray-955 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Badges
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Certifications & Credentials
          </h2>
          <p className="mt-4 text-lg text-slate-650 dark:text-slate-400">
            Validated industry-standard certificates verifying my expertise in frontend engineering.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-slate-200/60 dark:border-slate-800/40 shadow-sm flex flex-col justify-between group"
            >
              <div>
                {/* Badge Header Banner */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} border flex items-center justify-center text-xl mb-5 shadow-sm`}>
                  {cert.badge}
                </div>

                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-450 mb-4">
                  {cert.issuer}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-450 dark:text-slate-450 mt-4">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {cert.date}
                </span>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-750 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
