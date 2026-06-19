import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Front-End Developer Intern',
    company: 'Internship completion',
    location: 'Remote',
    period: 'June 2024 - August 2024',
    type: 'Internship',
    description: [
      'Designed and developed a responsive student portfolio website using HTML, CSS, and JavaScript.',
      'Implemented interactive sections for personal info, skills, projects, and contact forms to enhance user engagement.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900 border-y border-slate-100 dark:border-slate-900 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-indigo-500/5 blur-3xl rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Journey
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Professional Experience
          </h2>
          <p className="mt-4 text-lg text-slate-650 dark:text-slate-400">
            A timeline of my career history, freelance projects, and technical milestones.
          </p>
        </div>

        {/* Timeline Component */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 sm:ml-6 md:ml-32 py-2">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-6 sm:pl-8 pb-12 last:pb-2"
            >
              {/* Timeline Dot Icon */}
              <div className="absolute -left-[17px] top-1.5 bg-white dark:bg-gray-900 p-1.5 rounded-full border-2 border-indigo-600 dark:border-indigo-550 shadow-md text-indigo-600 dark:text-indigo-400 z-10">
                <Briefcase size={16} />
              </div>

              {/* Date Block for Desktop (Absolute Position on Left) */}
              <div className="hidden md:block absolute -left-[145px] top-2.5 w-28 text-right">
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-450 tracking-wider">
                  {exp.period.split(' - ')[0]}
                </span>
                <br />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">
                  to {exp.period.split(' - ')[1]}
                </span>
              </div>

              {/* Main Card */}
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-gray-850/40 border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-md transition-shadow">
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mt-1">
                      <span>{exp.company}</span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wide bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end text-xs text-slate-550 dark:text-slate-450 gap-1">
                    <span className="flex items-center gap-1 md:hidden font-semibold">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-2.5 text-slate-650 dark:text-slate-400 text-xs sm:text-sm">
                  {exp.description.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-indigo-500 font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
