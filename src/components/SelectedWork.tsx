import React, { useState } from 'react';
import { Project } from '../types';
import { heroStillSources } from '../data/heroStills';
import { Play } from 'lucide-react';

interface SelectedWorkProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ projects, onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const categories = ['ALL', 'MUSIC', 'SHOW', 'COMMERCIAL'];

  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="selected-work" className="w-full bg-[#F9F9F7] py-10 sm:py-14 lg:pt-8">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-3 mb-6 sm:mb-9 border-b border-[#1A1A1A] gap-3">
          <div className="flex items-baseline gap-4">
            <h2 className="type-section-title text-[#1A1A1A]">
              Long Form
            </h2>
          </div>

          {/* Minimalist Filter Navigation */}
          <div className="flex items-center gap-2 sm:gap-4 section-label type-muted overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`cursor-pointer transition-colors whitespace-nowrap px-2.5 py-1 ${
                  activeFilter === cat
                    ? 'text-[#1A1A1A] border-b border-[#1A1A1A]'
                    : 'hover:text-[#1A1A1A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Aligned 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-9 sm:gap-y-12">
          {filteredProjects.map((project, idx) => {
            const responsiveStill = heroStillSources[project.stillUrl];
            return (
              <div
                key={project.id}
                className="group cursor-pointer space-y-2 focus-visible:outline-2 focus-visible:outline-offset-4"
                role="button"
                tabIndex={0}
                aria-label={`View project: ${project.title}`}
                onClick={() => onSelectProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                {/* Visual Frame in strict 16:9 Aspect Ratio */}
                <div className="relative aspect-video bg-[#EAEAEA] border border-[#1A1A1A]/10 overflow-hidden">
                  <img
                    src={responsiveStill?.src ?? project.stillUrl}
                    srcSet={responsiveStill?.srcSet}
                    sizes={responsiveStill ? '(min-width: 1720px) 804px, (min-width: 768px) calc((100vw - 112px) / 2), (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)' : undefined}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out origin-center group-hover:scale-[1.03]"
                    loading="lazy"
                  />

                  {/* Top-left Index Slate */}
                  <div className="absolute top-3 left-3 section-label text-white bg-black/75 px-2 py-0.5 border border-white/10 flex items-center gap-1.5">
                    <span>{String(idx + 1).padStart(2, '0')} / {project.category}</span>
                  </div>

                  {/* Subtle Viewfinder Play on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none bg-black/25">
                    <div className="w-11 h-11 bg-[#F9F9F7] text-[#1A1A1A] flex items-center justify-center font-bold shadow-md">
                      <Play className="w-4 h-4 fill-[#1A1A1A] ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Minimalist Project Info */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="section-label">
                      {project.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1 type-body type-muted">
                    <span>{project.role}</span>
                    {project.highlightBadge && (
                      <span className="type-tag bg-black/5 px-2 py-0.5">
                        {project.highlightBadge}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
