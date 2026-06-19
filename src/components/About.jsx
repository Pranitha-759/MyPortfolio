import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, Code, Compass } from 'lucide-react';

function AnimatedCounter({ value, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) {
      setCount(value);
      return;
    }

    const totalSteps = 40;
    const stepTime = duration / totalSteps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / totalSteps;
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const nextCount = Math.round(end * easeProgress);

      setCount(nextCount);

      if (currentStep === totalSteps) {
        clearInterval(timer);
        setCount(end);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={elementRef}>{count}</span>;
}

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-gray-955 relative overflow-hidden">
      {/* Visual accents */}
      <div className="absolute top-1/3 left-0 w-64 h-64 bg-cyan-500/5 dark:bg-cyan-500/3 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Background
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Summary & Education
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Summary */}
          <div className="lg:col-span-6 flex">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-slate-200/60 dark:border-slate-800/40 shadow-sm flex flex-col justify-center w-full"
            >
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span>Summary</span>
              </h3>
              <p className="text-slate-650 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                Career-oriented and solution-centered expert seeking to use creativity and determination in working on the leading projects. Proactively seeking and creating chances to grow, learn and make a positive impact in a team which is challenging.
              </p>
            </motion.div>
          </div>

          {/* Right Block: Education Timeline */}
          <div className="lg:col-span-6 flex">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-gray-900 border border-slate-200/60 dark:border-slate-800/40 shadow-sm w-full flex flex-col justify-between"
            >
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-6">
                Education
              </h3>
              
              <div className="space-y-6 relative border-l border-slate-250 dark:border-slate-800 pl-5 ml-2">
                {/* College */}
                <div className="relative">
                  <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-indigo-600 border-2 border-white dark:border-gray-900" />
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-450 uppercase tracking-widest block mb-1">
                    2022 - 2026
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Bachelor's Degree
                  </h4>
                  <p className="text-xs sm:text-sm text-indigo-650 dark:text-indigo-400 font-semibold">
                    SRM University AP
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-450 mt-1 font-medium">
                    GPA: 8.18 / 10.0
                  </p>
                </div>

                {/* Intermediate */}
                <div className="relative">
                  <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-indigo-600 border-2 border-white dark:border-gray-900" />
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-455 uppercase tracking-widest block mb-1">
                    2022
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Class 12th
                  </h4>
                  <p className="text-xs sm:text-sm text-indigo-650 dark:text-indigo-400 font-semibold">
                    Bhashyam BIIT Junior College
                  </p>
                  <p className="text-xs text-slate-505 dark:text-slate-450 mt-1 font-medium">
                    Percentage: 92.6%
                  </p>
                </div>

                {/* High School */}
                <div className="relative">
                  <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-indigo-600 border-2 border-white dark:border-gray-900" />
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-455 uppercase tracking-widest block mb-1">
                    2020
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Class 10th
                  </h4>
                  <p className="text-xs sm:text-sm text-indigo-650 dark:text-indigo-400 font-semibold">
                    Bhashyam High School
                  </p>
                  <p className="text-xs text-slate-505 dark:text-slate-450 mt-1 font-medium">
                    Percentage: 97.8%
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
