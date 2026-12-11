import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { editEnquiryLinks } from '../data/editEnquiries';
import type { Project } from '../types';

const enquiry = editEnquiryLinks();

interface HeroProps {
  featuredProject: Project;
  onOpenFeaturedProject?: () => void;
  onScrollToWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ featuredProject, onOpenFeaturedProject, onScrollToWork }) => {
  const [activeStill, setActiveStill] = useState(0);
  const stills = featuredProject.stills?.length ? featuredProject.stills : [featuredProject.stillUrl];
  const isBrownEyes = featuredProject.id === 'zippo-karie-glaza';
  const stillIndex = activeStill % stills.length;
  const formattedIndex = String(stillIndex + 1).padStart(2, '0');
  const formattedTotal = String(stills.length).padStart(2, '0');

  function stepStill(direction: number) {
    setActiveStill((previous) => (previous + direction + stills.length) % stills.length);
  }

  return (
    <section className="relative w-full border-b border-[#1A1A1A] bg-[#F9F9F7] overflow-hidden">
      {/* Centered Large Bold Title Section */}
      <div id="book-an-edit" className="scroll-mt-20 max-w-[1720px] mx-auto px-4 sm:px-8 pt-10 sm:pt-14 pb-8 sm:pb-10 text-center border-b border-[#1A1A1A]/10">
        <h1 className="font-editorial text-[clamp(2.6rem,7.2vw,7rem)] text-balance lining-nums tracking-[-0.012em] uppercase text-[#1A1A1A] leading-[0.95]">
          <span className="sr-only">Artem Sambura — DELTA FILM: </span>
          Directing, Editing, VFX, 3D
        </h1>
        <p className="text-[12px] sm:text-[14px] uppercase tracking-[0.25em] text-[#666666] mt-4 font-mono-spec">
          MUSIC VIDEOS · COMMERCIALS · ENTERTAINMENT
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href={enquiry.email} className="inline-flex min-h-11 items-center justify-center border border-[#1A1A1A] bg-[#1A1A1A] px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-[#F9F9F7] hover:bg-transparent hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4">
            Get an edit quote
          </a>
          <a href={enquiry.whatsapp} className="inline-flex min-h-11 items-center px-1 text-[12px] text-[#444444] underline decoration-[#888888] underline-offset-4 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Request an edit quote on WhatsApp">
            WhatsApp
          </a>
        </div>
      </div>

      {/* Main Hero Visual Section */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Cinematic Visual (Left 8 Cols) */}
          <div className="lg:col-span-8 flex flex-col space-y-3">
            <button
              type="button"
              aria-label={`View featured project: ${featuredProject.title}`}
              className={`relative block w-full bg-black group overflow-hidden cursor-pointer border border-[#1A1A1A]/10 focus-visible:outline-2 focus-visible:outline-offset-4 ${isBrownEyes ? 'aspect-[160/67]' : 'aspect-video'}`}
              onClick={onOpenFeaturedProject}
            >
              <img
                src={stills[stillIndex]}
                alt=""
                fetchPriority={stillIndex === 0 ? 'high' : 'auto'}
                decoding={stillIndex === 0 ? 'sync' : 'async'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute inset-0 border border-white/10 pointer-events-none"></span>
              <span className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 text-white text-left select-none text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-mono-spec bg-black/80 px-3 py-2 border border-white/20 font-bold">
                Featured Work · {featuredProject.title}
              </span>
              <span className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 bg-[#F9F9F7] text-[#1A1A1A] text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold">
                View Project
              </span>
            </button>

            <div className="flex items-center justify-between gap-3 font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#555555]">
              {stills.length > 1 && (
                <div
                  role="group"
                  aria-label="Featured project stills"
                  className="flex items-center gap-2"
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    event.stopPropagation();
                    stepStill(event.key === 'ArrowLeft' ? -1 : 1);
                  }}
                >
                  <button type="button" aria-label="Previous still" onClick={() => stepStill(-1)} className="grid size-11 place-items-center border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2">
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <span aria-live="polite" aria-atomic="true" className="min-w-[4.5ch] text-center tabular-nums">
                    <span className="sr-only">Still </span>{formattedIndex} / {formattedTotal}
                  </span>
                  <button type="button" aria-label="Next still" onClick={() => stepStill(1)} className="grid size-11 place-items-center border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2">
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
              <span className="ml-auto text-right">Available for freelance work</span>
            </div>
          </div>

          {/* Right Column: Statement & Direct Actions */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full pt-1 lg:pt-2 space-y-8">
            <div className="space-y-6">
              
              <div className="space-y-4">
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#444444]">
                  I’m Artem Sambura, a freelance director and editor working across VFX and 3D. I cut music videos and brand films, handle the grade and sound design, and deliver social versions from the same footage. My work includes campaigns for MTS and Sberbank.
                </p>
              </div>

              <div className="pt-2 border-t border-[#1A1A1A]/10">
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A] mb-1">
                  DIRECT CONTACT
                </div>
                <a
                  href="mailto:hello@delta-film.com"
                  className="text-[12px] text-[#555555] hover:text-[#1A1A1A] transition-colors block font-mono-spec"
                >
                  hello@delta-film.com
                </a>
              </div>

            </div>

            {/* Quick Action Button */}
            <div className="pt-6 border-t border-[#1A1A1A]/10">
              <a
                href="#selected-work"
                onClick={onScrollToWork}
                className="w-full py-3.5 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F9F7] hover:bg-transparent hover:text-[#1A1A1A] text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-150 cursor-pointer flex items-center justify-between px-4"
              >
                <span>SELECTED WORKS</span>
                <span className="text-[10px]">↓</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
