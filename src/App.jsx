import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './components/ThemeContext';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyHireMe from './components/WhyHireMe';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Simulate loading state for animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds loading experience
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Loading Screen Animation */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gray-955 text-white"
          >
            {/* Spinning Neon Aura */}
            <div className="relative flex items-center justify-center w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-violet-500 border-b-cyan-500 border-l-transparent animate-spin" />
              <div className="text-xl font-heading font-extrabold text-indigo-400">
                A
              </div>
            </div>

            {/* Custom Loading Title */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="font-heading font-bold text-sm tracking-widest uppercase text-slate-400"
            >
              Loading Portfolio...
            </motion.p>
          </motion.div>
        ) : (
          /* Main Website Content */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-slate-50 text-slate-800 dark:bg-gray-955 dark:text-slate-100 transition-colors duration-300 flex flex-col"
          >
            {/* Navigation Header */}
            <Navbar />

            {/* Main Content Sections */}
            <main className="flex-grow">
              <Hero />
              <WhyHireMe />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Certifications />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
}
