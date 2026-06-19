import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Laptop, Lightbulb, RefreshCw, Users } from 'lucide-react';

const reasons = [
  {
    icon: <Code2 size={24} />,
    title: 'Strong JavaScript Fundamentals',
    description: 'Deep understanding of JS internals, ES6+ syntax, asynchronous programming, scopes, closures, and performance optimization.',
    color: 'from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400',
    border: 'hover:border-amber-500/50',
  },
  {
    icon: <Cpu size={24} />,
    title: 'React Development Expertise',
    description: 'Expertise in building scalable React apps using hooks, context, performance optimization APIs (memo, useMemo), state management, and modern patterns.',
    color: 'from-blue-500/20 to-sky-500/20 text-blue-600 dark:text-blue-400',
    border: 'hover:border-blue-500/50',
  },
  {
    icon: <Laptop size={24} />,
    title: 'Responsive UI Development',
    description: 'Crafting pixel-perfect layouts that look gorgeous across mobile, tablet, and desktop devices using mobile-first approaches with Tailwind CSS.',
    color: 'from-teal-500/20 to-emerald-500/20 text-teal-600 dark:text-teal-400',
    border: 'hover:border-teal-500/50',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Problem-Solving Skills',
    description: 'Strong analytical thinking to debug complex UI bugs, optimize heavy bundle sizes, and implement intuitive client-side features.',
    color: 'from-red-500/20 to-rose-500/20 text-rose-600 dark:text-rose-400',
    border: 'hover:border-rose-500/50',
  },
  {
    icon: <RefreshCw size={24} />,
    title: 'Clean and Maintainable Code',
    description: 'Writing DRY, self-documenting code, strictly adhering to best practices, robust folder structures, ESLint/Prettier configurations, and naming conventions.',
    color: 'from-indigo-500/20 to-violet-500/20 text-indigo-600 dark:text-indigo-400',
    border: 'hover:border-indigo-500/50',
  },
  {
    icon: <Users size={24} />,
    title: 'Team Collaboration',
    description: 'Experienced in Agile teams, git workflows (branching, PR reviews), collaborating with UI designers (Figma), and translating user stories to features.',
    color: 'from-pink-500/20 to-fuchsia-500/20 text-pink-600 dark:text-pink-400',
    border: 'hover:border-pink-500/50',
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 15 },
  },
};

export default function WhyHireMe() {
  return (
    <section
      id="why-hire-me"
      className="py-20 relative overflow-hidden bg-white dark:bg-gray-900 border-y border-slate-100 dark:border-slate-900"
    >
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/3 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 dark:bg-violet-500/3 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4"
          >
            Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white"
          >
            Why Hire Me?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-slate-650 dark:text-slate-400"
          >
            I combine technical engineering strength with aesthetic styling skills to deliver outstanding web experiences.
          </motion.p>
        </div>

        {/* Reason Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`p-6 rounded-2xl bg-slate-50 dark:bg-gray-850/50 border border-slate-150 dark:border-slate-800/60 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col items-start ${item.border}`}
            >
              {/* Icon Container */}
              <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} mb-5 shadow-inner`}>
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
