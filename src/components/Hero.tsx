import { track } from '../analytics';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { editEnquiryLinks } from '../data/editEnquiries';
import { heroStillSources } from '../data/heroStills';
import type { Project } from '../types';

const enquiry = editEnquiryLinks();
const heroStillSizes = '(min-width: 1720px) 1088px, (min-width: 1024px) calc(66.667vw - 59px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)';

interface HeroProps {
  featuredProject: Project;
  onOpenFeaturedProject?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ featuredProject, onOpenFeaturedProject }) => {
  const [activeStill, setActiveStill] = useState(0);
  const [isLoadingStill, setIsLoadingStill] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const visibleImage = useRef<HTMLImageElement>(null);
  const requestedStill = useRef(0);
  const requestSequence = useRef(0);
  const preparedStills = useRef(new Map<string, { image: HTMLImageElement; ready: Promise<void> }>());
  const stills = featuredProject.stills?.length ? featuredProject.stills : [featuredProject.stillUrl];
  const isBrownEyes = featuredProject.id === 'zippo-karie-glaza';
  const stillIndex = activeStill % stills.length;
  const stillUrl = stills[stillIndex];
  const stillSource = heroStillSources[stillUrl];

  const prepareStill = useCallback((url: string, priority: 'high' | 'low') => {
    const cached = preparedStills.current.get(url);
    if (cached) {
      if (priority === 'high') cached.image.fetchPriority = 'high';
      return cached.ready;
    }

    const source = heroStillSources[url];
    const image = new Image();
    image.fetchPriority = priority;
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    if (source) {
      image.sizes = heroStillSizes;
      image.srcset = source.srcSet;
    }
    image.src = source?.src ?? url;
    const ready = image.decode().catch((error) => {
      if (image.complete && image.naturalWidth) return;
      preparedStills.current.delete(url);
      throw error;
    });
    preparedStills.current.set(url, { image, ready });
    return ready;
  }, []);

  useEffect(() => {
    const image = visibleImage.current;
    const next = stills[(stillIndex + 1) % stills.length];
    const network = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!image || stills.length < 2 || network.connection?.saveData) return;
    let timer = 0;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (requestedStill.current === stillIndex) void prepareStill(next, 'low').catch(() => {});
      }, 220);
    };
    if (image.complete && image.naturalWidth) schedule();
    else image.addEventListener('load', schedule, { once: true });
    return () => {
      window.clearTimeout(timer);
      image.removeEventListener('load', schedule);
    };
  }, [stills, stillIndex, prepareStill]);

  function stepStill(direction: number) {
    const target = (requestedStill.current + direction + stills.length) % stills.length;
    const sequence = ++requestSequence.current;
    requestedStill.current = target;
    setLoadFailed(false);

    if (target === stillIndex) {
      setIsLoadingStill(false);
      return;
    }

    setIsLoadingStill(true);
    void prepareStill(stills[target], 'high')
      .then(() => {
        if (sequence !== requestSequence.current) return;
        setActiveStill(target);
        setIsLoadingStill(false);
      })
      .catch(() => {
        if (sequence !== requestSequence.current) return;
        requestedStill.current = stillIndex;
        setLoadFailed(true);
        setIsLoadingStill(false);
      });
  }

  return (
    <section className="relative w-full border-b border-[#1A1A1A] bg-[#F9F9F7] overflow-hidden">
      {/* Centered Large Bold Title Section */}
      <div id="book-an-edit" className="scroll-mt-20 max-w-[1720px] mx-auto px-4 sm:px-8 pt-10 pb-8 sm:pt-12 sm:pb-9 lg:pt-6 lg:pb-5 text-center border-b border-[#1A1A1A]/10">
        <h1 className="type-display text-balance text-[#1A1A1A]">
          <span className="sr-only">Artem Sambura — DELTA FILM: </span>
          Directing, Editing, VFX, 3D
        </h1>
        <p className="section-label type-muted mt-4 lg:mt-2">
          MUSIC VIDEOS · COMMERCIALS · ENTERTAINMENT
        </p>
        <div className="mt-6 lg:mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a href={enquiry.email} onClick={()=>track('contact_click',{contact_channel:'email',cta_location:'hero'})} className="inline-flex min-h-11 items-center justify-center border border-[#1A1A1A] bg-[#1A1A1A] px-5 py-3 section-label text-[#F9F9F7] hover:bg-transparent hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4">
            Get an edit quote
          </a>
          <a href={enquiry.whatsapp} onClick={()=>track('contact_click',{contact_channel:'whatsapp',cta_location:'hero'})} className="inline-flex min-h-11 items-center px-2 section-label type-muted hover:bg-black/5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Request an edit quote on WhatsApp">
            WhatsApp
          </a>
        </div>
      </div>

      {/* Main Hero Visual Section */}
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 py-8 sm:py-10 lg:pt-6 lg:pb-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Cinematic Visual (Left 8 Cols) */}
          <figure className="lg:col-span-8 flex flex-col space-y-3">
            <button
              type="button"
              aria-label={`View featured project: ${featuredProject.title}`}
              className={`relative block w-full bg-black group overflow-hidden cursor-pointer border border-[#1A1A1A]/10 focus-visible:outline-2 focus-visible:outline-offset-4 ${isBrownEyes ? 'aspect-[2/1] sm:aspect-[160/67]' : 'aspect-video'}`}
              onClick={onOpenFeaturedProject}
            >
              <img
                ref={visibleImage}
                src={stillSource?.src ?? stillUrl}
                srcSet={stillSource?.srcSet}
                sizes={stillSource ? heroStillSizes : undefined}
                alt=""
                fetchPriority={stillIndex === 0 ? 'high' : 'auto'}
                decoding={stillIndex === 0 ? 'sync' : 'async'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute inset-0 border border-white/10 pointer-events-none"></span>
            </button>

            <figcaption className="flex items-stretch justify-between gap-3">
              {stills.length > 1 && (
                <div
                  role="group"
                  aria-label="Featured project stills"
                  className="flex shrink-0 items-stretch gap-2"
                  onKeyDown={(event) => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    event.stopPropagation();
                    stepStill(event.key === 'ArrowLeft' ? -1 : 1);
                  }}
                >
                  <button type="button" aria-label="Previous still" onClick={() => stepStill(-1)} className="grid min-h-11 w-11 place-items-center border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2">
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <span aria-live="polite" aria-atomic="true" className="sr-only">
                    {loadFailed ? 'Could not load that still. Try again.' : isLoadingStill ? 'Loading still' : `Still ${stillIndex + 1} of ${stills.length}`}
                  </span>
                  <button type="button" aria-label="Next still" onClick={() => stepStill(1)} className="grid min-h-11 w-11 place-items-center border border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2">
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
              <div className="ml-auto min-w-0 flex flex-col justify-center border border-[#1A1A1A] bg-[#1A1A1A] px-3 py-2 text-right section-label text-[#F9F9F7] sm:flex-row sm:items-center sm:gap-2">
                <span className="block">Featured work</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="block">{featuredProject.title}</span>
              </div>
            </figcaption>
          </figure>

          <div className="lg:col-span-4 lg:pt-2">
            <p className="type-body type-muted">
              I’m Artem Sambura, a freelance director and editor working across VFX and 3D. I cut music videos and brand films, handle the grade and sound design, and deliver social versions from the same footage. My work includes campaigns for MTS and Sberbank.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
