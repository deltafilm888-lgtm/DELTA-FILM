import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const reelUrl = 'https://www.instagram.com/reel/DgNcBoGyQkC/';
const videoUrl = '/short-form/dnd-active-reel.mp4';
const posterUrl = '/short-form/dnd-active-poster.jpg';
const animationTitle = 'AI Animation with AI Voiceover';
const animationVimeoUrl = 'https://vimeo.com/1252889217';
const cardClass = 'mx-auto flex w-full max-w-[360px] flex-col gap-3 md:grid md:max-w-none md:grid-cols-[11rem_minmax(0,1fr)] md:items-start md:gap-4 lg:grid-cols-[12.75rem_minmax(0,1fr)] lg:gap-5';
const titleClass = 'font-project-title text-xl font-bold leading-tight tracking-tight sm:text-2xl';
const linkClass = 'mt-1 inline-block text-sm text-[#555555] underline underline-offset-4';
const frameClass = 'block aspect-[9/16] h-auto w-full bg-[#1A1A1A] md:order-first';

export function ShortForm() {
  const [playbackFailed, setPlaybackFailed] = useState(false);

  return (
    <section id="short-form" aria-label="Short form" className="w-full scroll-mt-20 border-b border-[#1A1A1A] bg-[#F9F9F7] text-[#1A1A1A]">
      <details
        open
        onToggle={({ currentTarget }) => {
          if (!currentTarget.open) currentTarget.querySelectorAll('video').forEach((video) => video.pause());
        }}
        className="group mx-auto max-w-[1720px] px-4 sm:px-8"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[11px] font-bold tracking-[0.2em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[13px] [&::-webkit-details-marker]:hidden">
          Short Form
          <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
        </summary>
        <div className="border-t border-[#1A1A1A]/10 py-6">
          <div className="mx-auto grid max-w-[1040px] gap-8 md:grid-cols-2 md:gap-6 lg:gap-8">
            <article className={cardClass}>
              <div>
                <h2 className={titleClass}>DND Active</h2>
                <p className="mt-2 text-sm font-semibold">1M views in 17 hours</p>
                <p className="mt-1 text-sm leading-snug text-[#555555]">
                  Viral reel for activewear brand DND Active, styled as a retro TV infomercial.
                </p>
                <a href={reelUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  On @dndactive.co
                </a>
              </div>
              {playbackFailed ? (
                <a
                  href={videoUrl}
                  download
                  className={`relative text-white focus-visible:outline-2 focus-visible:outline-offset-4 ${frameClass}`}
                >
                  <img src={posterUrl} alt="" className="h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-[#1A1A1A] px-4 py-3 text-center text-sm">
                    Download Reel (MP4)
                  </span>
                </a>
              ) : (
                <video
                  src={videoUrl}
                  poster={posterUrl}
                  aria-label="DND Active campaign"
                  width={270}
                  height={480}
                  controls
                  playsInline
                  preload="none"
                  onError={() => setPlaybackFailed(true)}
                  className={frameClass}
                />
              )}
            </article>
            <article id="ai-animation" className={`scroll-mt-20 border-t border-[#1A1A1A]/10 pt-8 md:border-t-0 md:pt-0 ${cardClass}`}>
              <div>
                <h2 className={titleClass}>{animationTitle}</h2>
                <p className="mt-2 text-sm leading-snug text-[#555555]">
                  A 26-second comic-style short with animated characters, AI voiceover and on-screen dialogue.
                </p>
                <a href={animationVimeoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Watch on Vimeo
                </a>
              </div>
              <video
                src="/short-form/ai-animation.mp4"
                poster="/short-form/ai-animation-poster.webp"
                aria-label={animationTitle}
                width={270}
                height={480}
                controls
                playsInline
                preload="none"
                className={frameClass}
              />
            </article>
          </div>
        </div>
      </details>
    </section>
  );
}
