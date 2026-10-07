import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  X,
  Code2,
  FolderKanban,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import SectionHeading from '../common/SectionHeading';

import CardTilt from '../common/CardTilt';
import { projectCategories, projectsData } from '../../data/projects';

export default function ProjectsForge({ soundEffects }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projectsData.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  const handleOpenModal = (project) => {
    if (soundEffects?.playClick) soundEffects.playClick(640);
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeading
        tag="PROJECT FORGE"
        number="06"
        title="BUILT & FORGED ARTIFACTS"
        subtitle="Engineered systems, algorithmic solvers, full-stack pipelines, and exploratory AI laboratories."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {projectCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (soundEffects?.playClick) soundEffects.playClick(600);
                setActiveCategory(cat.id);
              }}
              onMouseEnter={() => soundEffects?.playHover && soundEffects.playHover()}
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all uppercase ${
                isActive
                  ? 'bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(229,9,20,0.5)] border border-red-400'
                  : 'bg-black/60 text-slate-400 hover:text-white border border-slate-800 hover:border-red-900/60'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <CardTilt className="h-full p-6 sm:p-7 rounded-xl bg-[#09070c]/90 border border-red-950/70 hover:border-red-500/60 transition-all duration-300 flex flex-col justify-between group shadow-xl">
              <div>
                {/* Status & Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded bg-red-950/50 border border-red-500/30 text-[10px] font-mono text-red-300 font-bold uppercase tracking-wider">
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.date}</span>
                </div>

                {/* Project Title */}
                <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-red-400 transition-colors mb-2 flex items-center justify-between">
                  <span>{project.title}</span>
                </h3>
                <p className="text-xs font-mono text-red-400/80 mb-3">{project.subtitle}</p>

                {/* Summary */}
                <p className="text-xs text-slate-400 leading-relaxed font-light mb-6">
                  {project.summary}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-black/60 border border-red-950 text-[10px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleOpenModal(project)}
                  className="text-xs font-mono text-slate-300 hover:text-white flex items-center gap-1 group/btn"
                >
                  <span>SPECIFICATIONS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-red-500 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded bg-black/60 border border-slate-800 hover:border-red-500 hover:text-red-400 text-slate-400 transition-all"
                      title="View GitHub Repository"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded bg-red-950/60 border border-red-500/50 hover:bg-red-600 text-white transition-all shadow-[0_0_10px_rgba(229,9,20,0.4)]"
                      title="Launch Live Demo"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </CardTilt>
          </motion.div>
        ))}
      </div>

      {/* Expandable Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl p-6 sm:p-8 rounded-xl bg-[#0b080f] border-2 border-red-500/60 shadow-[0_0_50px_rgba(229,9,20,0.5)] max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-red-950/60 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4">
                <span className="px-2.5 py-1 rounded bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-mono font-bold uppercase">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="font-cinzel text-2xl font-bold text-white mt-2">
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-red-400">{selectedProject.subtitle}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed font-light mb-6">
                {selectedProject.description}
              </p>

              {/* Key Highlights */}
              <div className="mb-6">
                <h4 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                  ARCHITECTURAL HIGHLIGHTS:
                </h4>
                <div className="space-y-2">
                  {selectedProject.highlights.map((hl, hIdx) => (
                    <div
                      key={hIdx}
                      className="p-2.5 rounded bg-black/50 border border-red-950/60 flex items-start gap-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <h4 className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                  TECHNOLOGIES UTILIZED:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded bg-red-950/40 border border-red-900/50 text-xs font-mono text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded bg-black/80 hover:bg-black border border-slate-700 hover:border-red-500 text-xs font-mono text-white flex items-center gap-2 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>VIEW REPOSITORY</span>
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(229,9,20,0.5)]"
                  >
                    <span>LAUNCH DEMO</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
