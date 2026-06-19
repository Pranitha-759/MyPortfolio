import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, ListChecks } from 'lucide-react';
import { Github } from './Icons';

const projectsData = [
  {
    id: 1,
    title: 'Invisible Digital Watermarking For Copyright Protection',
    description: 'A secure web application for image watermarking using DWT SVD mathematical algorithms to facilitate copyright protection and tamper detection.',
    image: 'gradient-blue',
    tags: ['Flask', 'JavaScript', 'Python', 'DWT SVD'],
    category: 'JavaScript',
    github: 'https://github.com/Pranitha-759/digital-watermarking',
    demo: 'https://digital-watermarking-demo.vercel.app',
    features: [
      'Flask server back-end computation',
      'DWT SVD hidden watermark embedding',
      'User-friendly image upload & preview UI',
      'Robust extraction & tamper detection tools'
    ]
  },
  {
    id: 2,
    title: 'Patient Sentiment Analysis',
    description: 'A real-time sentiment analysis dashboard employing Python NLP classifiers to parse patient feedback, track satisfaction trends, and automate admin workflows.',
    image: 'gradient-purple',
    tags: ['Python', 'NLP', 'Machine Learning', 'UI Integration'],
    category: 'Python',
    github: 'https://github.com/Pranitha-759/patient-sentiment-analysis',
    demo: 'https://patient-sentiment-demo.vercel.app',
    features: [
      'ML-driven sentiment classification',
      'Interactive student/patient metrics grids',
      'Secure user login & credential security',
      'Satisfaction trend line charts & reports'
    ]
  },
  {
    id: 3,
    title: 'E-commerce QuickBasket',
    description: 'A high-performance modern e-commerce storefront with modular product layout components, reactive cart systems, and fluid layout animations.',
    image: 'gradient-sunset',
    tags: ['React', 'Tailwind', 'ShadCN UI', 'E-commerce'],
    category: 'React',
    github: 'https://github.com/Pranitha-759/quickbasket',
    demo: 'https://quickbasket-demo.vercel.app',
    features: [
      'Enhanced responsive storefront grid',
      'Modular listings & detail view components',
      'Reactive cart add/remove state control',
      'Scalable frontend structure ready for API integrations'
    ]
  },
  {
    id: 4,
    title: 'Secure Food Ordering System Backend',
    description: 'A scalable food ordering service backend leveraging enterprise Spring Boot architecture, Spring Security authorization, and transactional order workflows.',
    image: 'gradient-orange',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'MySQL'],
    category: 'Java',
    github: '',
    demo: 'https://github.com/Pranitha-759/food-ordering-system',
    features: [
      'JWT Token login & role authorization',
      'Restaurant catalog & menu CRUD endpoints',
      'Spring Data JPA mapping & Hibernate query flow',
      'Global exception handling & Swagger API docs'
    ]
  }
];

const categories = ['All', 'React', 'JavaScript', 'Python', 'Java'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter || p.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-gray-955 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 mb-4">
            Works
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-slate-650 dark:text-slate-400">
            Explore a curated selection of web applications showcasing frontend engineering expertise and interactive design systems.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-xl font-heading text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white dark:bg-gray-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group rounded-2xl bg-white dark:bg-gray-900 border border-slate-200/60 dark:border-slate-800/40 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Project Image Header */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                  {/* Premium gradients for abstract project visuals */}
                  <div
                    className={`w-full h-full bg-gradient-to-br ${
                      project.image === 'gradient-purple'
                        ? 'from-purple-600 via-indigo-650 to-pink-500'
                        : project.image === 'gradient-blue'
                        ? 'from-blue-600 via-indigo-650 to-cyan-500'
                        : project.image === 'gradient-sunset'
                        ? 'from-orange-500 via-pink-600 to-indigo-600'
                        : 'from-amber-500 via-orange-600 to-red-600'
                    } flex flex-col items-center justify-center p-8 text-white relative`}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
                    <Layers size={48} className="mb-4 opacity-80 animate-pulse-slow" />
                    <h4 className="font-heading font-extrabold text-xl text-center px-4 tracking-tight drop-shadow-sm">
                      {project.title}
                    </h4>
                  </div>

                  {/* Tech Tags Overlay */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase bg-slate-900/80 text-white rounded-md backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Features List */}
                    <div className="mb-6 bg-slate-50 dark:bg-gray-850/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800/50">
                      <h4 className="font-heading font-bold text-xs text-slate-500 dark:text-slate-450 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                        <ListChecks size={14} />
                        Key Features
                      </h4>
                      <ul className="space-y-2 text-slate-650 dark:text-slate-400 text-xs sm:text-sm">
                        {project.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-indigo-500 font-bold">✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions & Tag Footer */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between flex-wrap gap-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(t => (
                        <span key={t} className="text-[10px] font-semibold text-slate-550 dark:text-slate-450 bg-slate-100 dark:bg-gray-800 px-2 py-0.5 rounded-md">
                          #{t.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-lg transition-colors"
                          title="GitHub Repository"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-650 hover:bg-indigo-750 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-lg shadow-sm transition-all"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
