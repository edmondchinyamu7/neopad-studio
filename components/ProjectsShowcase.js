'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS_CATALOG } from '@/lib/projectsCatalog';

function ProjectPreviewMedia({ project, priority = false, sizes }) {
  const [failed, setFailed] = useState(false);

  if (failed || !project.image) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#171512] p-6 text-center">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[#d4af37] uppercase">
          {project.categoryLabel}
        </span>
        <p className="mt-2 max-w-xs text-sm font-medium text-[#f5eed8]">{project.title}</p>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.imageAlt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return PROJECTS_CATALOG.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      const matchesQuery =
        !query ||
        [project.title, project.summary, project.sector, project.categoryLabel, ...project.deliverables]
          .join(' ')
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchTerm]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchTerm('');
  };

  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="showcase-heading">
      <div className="page-width">
        <div className="flex flex-col gap-6 border-b border-[#eae4d5] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#8c6c18] uppercase">
              Portfolio Archive
            </p>
            <h2
              id="showcase-heading"
              className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#161513] sm:text-4xl md:text-5xl [text-wrap:balance]"
            >
              Websites, apps &amp; interfaces built for <em className="text-[#a68020]">real-world use.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#686257]">
            Filter by discipline or open any case study to inspect deliverables, design approach, and launch outcomes.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f8f5ec] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[40px] shrink-0 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b58d29] ${
                    isActive
                      ? 'bg-[#11100d] text-[#d4af37] shadow-sm'
                      : 'text-[#4a453c] hover:bg-white/80 hover:text-[#161513]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex min-h-[42px] w-full items-center rounded-lg border border-[#dfd7c4] bg-white px-3.5 text-[#686257] focus-within:border-[#b58d29] focus-within:ring-2 focus-within:ring-[#d4af37]/20 sm:w-72">
              <Search size={15} className="shrink-0 text-[#8c6c18]" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search websites, apps, UX/UI…"
                aria-label="Search projects"
                className="ml-2.5 w-full bg-transparent text-xs text-[#161513] placeholder:text-[#8c8575] focus:outline-none"
              />
            </label>
            <span className="text-xs font-medium text-[#686257] tabular-nums">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>
        </div>

        {/* Showcase Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#eae4d5] bg-[#faf8f2] px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#161513]">No matching projects found</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#686257]">
              Try clearing your search keyword or switching back to all studio works.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#11100d] px-5 py-2 text-xs font-semibold text-[#d4af37] transition-colors hover:bg-[#23201a]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isSpotlight = activeCategory === 'all' && !searchTerm.trim() && project.featured;
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#eae4d5] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#c5a04b] hover:shadow-[0_18px_40px_-14px_rgba(17,16,13,0.14)] ${
                    isSpotlight ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_0.85fr]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className={`relative block w-full overflow-hidden bg-[#171512] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b58d29] ${
                      isSpotlight ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectPreviewMedia
                      project={project}
                      priority={index === 0}
                      sizes={
                        isSpotlight
                          ? '(max-width: 1024px) 100vw, 55vw'
                          : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                      }
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#7b7364] tabular-nums">
                        <span className="font-semibold text-[#8c6c18]">{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mt-3 text-xl leading-snug font-semibold tracking-tight text-[#161513] [text-wrap:balance]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left transition-colors hover:text-[#8c6c18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b58d29]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#686257]">{project.summary}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#f0ebe0] pt-4">
                      <span className="text-xs font-medium text-[#686257] tabular-nums">
                        {project.departmentCode} · {project.timeline}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-semibold whitespace-nowrap text-[#161513] transition-colors hover:text-[#8c6c18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b58d29]"
                      >
                        View case study
                        <ArrowUpRight size={15} className="text-[#9c7921]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#e6decb] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#11100d]/85 text-white transition-colors hover:bg-[#11100d] hover:text-[#d4af37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171512]">
                <ProjectPreviewMedia
                  project={selectedProject}
                  sizes="(max-width: 900px) 100vw, 896px"
                />
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#7b7364] tabular-nums">
                  <span className="font-semibold text-[#8c6c18]">{selectedProject.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.departmentCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.timeline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl leading-tight font-semibold tracking-tight text-[#161513] sm:text-3xl [text-wrap:balance]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#686257] sm:text-base">
                  {selectedProject.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#eae4d5] pt-7 md:grid-cols-3">
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.12em] text-[#8c6c18] uppercase">
                      Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a453c]">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.12em] text-[#8c6c18] uppercase">
                      Approach
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a453c]">
                      {selectedProject.approach}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.12em] text-[#8c6c18] uppercase">
                      Outcome
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a453c]">
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-t border-[#eae4d5] pt-6">
                  <h4 className="text-xs font-bold tracking-[0.12em] text-[#686257] uppercase">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#161513] sm:grid-cols-3">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item} className="border-t border-[#f3efe4] pt-2 sm:border-t-0 sm:pt-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#eae4d5] pt-6">
                  <Link
                    href={selectedProject.departmentHref}
                    className="inline-flex min-h-[42px] items-center gap-2 text-xs font-semibold whitespace-nowrap text-[#4a453c] underline decoration-[#d4af37] underline-offset-4 transition-colors hover:text-[#161513]"
                  >
                    Explore {selectedProject.departmentCode} capabilities
                  </Link>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#dfd7c4] px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#4a453c] transition-colors hover:border-[#b58d29] hover:text-[#161513]"
                    >
                      Close
                    </button>
                    <Link
                      href={selectedProject.consultationHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#11100d] px-5 py-2 text-xs font-semibold whitespace-nowrap text-[#d4af37] transition-colors hover:bg-[#23201a]"
                    >
                      Request a similar project
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
