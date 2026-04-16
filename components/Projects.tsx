 'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useEffect, useMemo, useState } from 'react';

type Props = {};

const Projects = ({}: Props) => {
  // Projects data is now driven from data/projects.tsx
  const [projects] = useState(PROJECTS);
  // Basic client-side filters
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [techFilter, setTechFilter] = useState<string>('All');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => set.add(p.category));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const techs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const cOk = categoryFilter === 'All' || p.category === categoryFilter;
      const tOk = techFilter === 'All' || p.technologies.includes(techFilter);
      return cOk && tOk;
    });
  }, [projects, categoryFilter, techFilter]);

  const openModal = (slug: string) => {
    setSelectedSlug(slug);
    setModalOpen(true);
  };

  const modalRef = (ref: HTMLElement | null) => {
    if (ref) ref.focus();
  };

  return (
    <>
    <section id="projects" className="py-20 bg-white dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Some of my recent work that showcases my skills
          </p>
        </motion.div>

        {/* Filters */}
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by technology"
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            {techs.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <span className="self-center text-sm text-gray-500" aria-live="polite">
            {filtered.length} of {projects.length} projects
          </span>
          <span />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                  {project.category}
                </div>

                {/* Links Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full hover:bg-primary-600 hover:text-white transition-colors"
                    title="View Live"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full hover:bg-primary-600 hover:text-white transition-colors"
                    title="View Code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-primary-600">{project.icon}</div>
                  <h3 className="text-xl font-bold text-dark-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-dark-600 dark:text-dark-400 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => openModal(project.slug)}
                    className="text-sm text-primary-600 hover:underline focus:outline-none"
                    aria-label={`View details for ${project.title}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/princefavour"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
    {modalOpen && (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-label="Project Details" onClick={() => setModalOpen(false)}>
        <div
          className="bg-white dark:bg-dark-800 rounded shadow-lg max-w-xl w-full mx-4 p-6"
          ref={modalRef}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          {(() => {
            const proj = projects.find((p) => p.slug === selectedSlug);
            if (!proj) return null;
            return (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold">{proj.title}</h3>
                  <button aria-label="Close details" onClick={() => setModalOpen(false)} className="text-gray-600">✕</button>
                </div>
                <p className="mb-4 text-sm text-gray-700 dark:text-gray-200">{proj.description}</p>
                <div className="mb-4">
                  <strong>Tech:</strong>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {proj.technologies.map((t) => (
                      <span key={t} className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-4 items-center">
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2">
                      <ExternalLink className="w-5 h-5" /> Live
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2">
                      <Github className="w-5 h-5" /> Source
                    </a>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    )}
    </>
  );
};

export default Projects;
