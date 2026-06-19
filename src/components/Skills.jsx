import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Technical Skills',
    skills: [
      { name: 'AIML', level: 90 },
      { name: 'Deep Learning', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'C', level: 80 },
      { name: 'C++', level: 80 },
    ],
    color: 'border-amber-500/20 dark:border-amber-500/10 text-amber-600 dark:text-amber-400',
    barColor: 'bg-amber-500',
  },
  {
    title: 'Front-end',
    skills: [
      { name: 'React', level: 95 },
      { name: 'JavaScript', level: 92 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
    ],
    color: 'border-blue-500/20 dark:border-blue-500/10 text-blue-600 dark:text-blue-450',
    barColor: 'bg-blue-600 dark:bg-blue-500',
  },
  {
    title: 'Back-end',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'PHP', level: 80 },
    ],
    color: 'border-indigo-500/20 dark:border-indigo-500/10 text-indigo-650 dark:text-indigo-400',
    barColor: 'bg-indigo-600 dark:bg-indigo-500',
  },
  {
    title: 'Databases',
    skills: [
      { name: 'SQL', level: 85 },
      { name: 'MongoDB', level: 88 },
    ],
    color: 'border-emerald-500/20 dark:border-emerald-500/10 text-emerald-650 dark:text-emerald-450',
    barColor: 'bg-emerald-600 dark:bg-emerald-505',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900 border-y border-slate-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Stack
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            My Skills & Tech Stack
          </h2>
          <p className="mt-4 text-lg text-slate-650 dark:text-slate-400">
            A comprehensive overview of my technical capabilities and the technologies I utilize to bring concepts to life.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className={`p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-gray-850/40 border ${category.color} shadow-sm`}
            >
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    {/* Name & Percentage */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-450">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full h-2.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      {/* Animated Fill */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                        className={`h-full rounded-full ${category.barColor}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
