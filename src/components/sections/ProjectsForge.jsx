import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Sparkles,
  CheckCircle2,
  X,
  ArrowUpRight,
  Code2,
  FolderGit2,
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

  const featuredProject = projectsData.find((p) => p.featured) || projectsData[0];
  const secondaryProjects = filteredProjects.filter((p) => activeCategory !== 'all' || p.id !== featuredProject.id);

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
        tag="SELECTED WORKS"
        number="05"
        title="Featured Projects"
        subtitle="Full-stack web applications, algorithmic implementations, and software systems engineered for performance and scalability."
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
              className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all uppercase ${
                isActive
                  ? 'bg-[#7C3AED] text-white font-bold shadow-[0_0_15px_rgba(124,58,237,0.4)] border border-[#8B5CF6]'
                  : 'bg-[#111111] text-[#A1A1AA] hover:text-white border border-[#27272A] hover:border-[#7C3AED]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Featured Flagship Project */}
      {activeCategory === 'all' && featuredProject && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <CardTilt className="p-6 sm:p-8 rounded-2xl bg-[#111111] border border-[#7C3AED]/50 hover:border-[#8B5CF6] transition-all duration-300 shadow-2xl group">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Details (7 cols) */}
              <div className="lg:col-span-7 space-y-4 text-left">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-xs font-mono font-bold text-[#8B5CF6] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
                    FEATURED PROJECT
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40">
                    {featuredProject.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-space text-2xl sm:text-3xl font-bold text-white group-hover:text-[#8B5CF6] transition-colors mb-1">
                    {featuredProject.title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[#06B6D4]">
                    {featuredProject.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed font-light">
                  {featuredProject.description}
                </p>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {featuredProject.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-mono text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {featuredProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#0A0A0A] border border-[#27272A] text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_15px_rgba(124,58,237,0.4)] flex items-center gap-2"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#06B6D4]" />
                    </a>
                  )}

                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#0A0A0A] hover:bg-[#18181B] border border-[#27272A] hover:border-[#7C3AED] text-slate-300 hover:text-white font-mono text-xs font-semibold flex items-center gap-2 transition-all"
                    >
                      <GithubIcon className="w-4 h-4 text-zinc-400" />
                      <span>Source Code</span>
                    </a>
                  )}

                  <button
                    onClick={() => handleOpenModal(featuredProject)}
                    className="px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.04] text-[#A1A1AA] hover:text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#06B6D4]" />
                  </button>
                </div>
              </div>

              {/* Right Visual Preview Panel (5 cols) */}
              <div className="lg:col-span-5 rounded-xl bg-[#0A0A0A] border border-[#27272A] p-6 relative overflow-hidden flex flex-col justify-between min-h-[260px] shadow-inner text-left">
                <div className="flex items-center justify-between pb-3 border-b border-[#27272A] font-mono text-xs text-zinc-500">
                  <span className="flex items-center gap-2 text-[#06B6D4]">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>SYSTEM ARCHITECTURE</span>
                  </span>
                  <span>PRODUCTION BUILD</span>
                </div>

                <div className="my-auto py-6 text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] mx-auto p-[1px] shadow-[0_0_25px_rgba(124,58,237,0.4)]">
                    <div className="w-full h-full bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                      <FolderGit2 className="w-8 h-8 text-[#8B5CF6]" />
                    </div>
                  </div>
                  <h4 className="font-space text-lg font-bold text-white">
                    {featuredProject.title}
                  </h4>
                  <p className="text-xs text-[#A1A1AA] max-w-xs mx-auto">
                    {featuredProject.architecture}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#27272A] flex justify-between items-center text-[11px] font-mono text-zinc-400">
                  <span>Stack: {featuredProject.category.toUpperCase()}</span>
                  <span className="text-emerald-400">STATUS: DEPLOYED</span>
                </div>
              </div>

            </div>
          </CardTilt>
        </motion.div>
      )}

      {/* Grid of Secondary Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {secondaryProjects.map((project) => (
          <CardTilt
            key={project.id}
            className="p-6 rounded-2xl bg-[#111111] border border-[#27272A] hover:border-[#7C3AED]/50 transition-all duration-300 shadow-xl group flex flex-col justify-between text-left"
          >
            <div>
              {/* Category & Status */}
              <div className="flex items-center justify-between mb-3 text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-full bg-[#0A0A0A] border border-[#27272A] text-[#06B6D4]">
                  {project.category.toUpperCase()}
                </span>
                <span className="text-zinc-500 font-medium">
                  {project.status}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h4 className="font-space text-xl font-bold text-white group-hover:text-[#8B5CF6] transition-colors mb-1">
                {project.title}
              </h4>
              <p className="font-mono text-xs text-[#8B5CF6] mb-3">
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="text-xs text-[#A1A1AA] leading-relaxed font-light mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-[#0A0A0A] border border-[#27272A] text-[11px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#27272A] flex items-center justify-between">
              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#0A0A0A] hover:bg-[#7C3AED]/20 border border-[#27272A] hover:border-[#7C3AED] text-slate-300 hover:text-white transition-all"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4 text-[#06B6D4]" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#0A0A0A] hover:bg-[#18181B] border border-[#27272A] hover:border-[#8B5CF6] text-slate-300 hover:text-white transition-all"
                    title="Source Code"
                  >
                    <GithubIcon className="w-4 h-4 text-zinc-400" />
                  </a>
                )}
              </div>

              <button
                onClick={() => handleOpenModal(project)}
                className="text-xs font-mono text-[#8B5CF6] hover:text-[#A78BFA] flex items-center gap-1 font-semibold"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </CardTilt>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#111111] border border-[#27272A] p-6 sm:p-8 shadow-2xl space-y-6 text-left max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
                <div>
                  <span className="font-mono text-xs text-[#06B6D4] font-semibold uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-space text-2xl font-bold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="p-2 rounded-lg bg-[#0A0A0A] border border-[#27272A] text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="font-mono text-xs text-[#8B5CF6] font-bold uppercase mb-2">
                  Key Technical Highlights:
                </h4>
                <div className="space-y-1.5">
                  {selectedProject.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-mono text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs text-[#8B5CF6] font-bold uppercase mb-2">
                  Technologies Utilized:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-[#0A0A0A] border border-[#27272A] text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#27272A]">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#7C3AED] hover:bg-[#8B5CF6] text-white font-mono text-xs font-bold uppercase flex items-center gap-2"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg bg-[#0A0A0A] border border-[#27272A] text-white font-mono text-xs font-bold uppercase flex items-center gap-2 hover:border-[#7C3AED]"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
