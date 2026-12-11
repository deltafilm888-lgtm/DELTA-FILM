import { useRef, useState } from 'react';
import { ArrowDownRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const reels = {
  dnd: {
    title: 'DND Active',
    caption: 'Retro TV infomercial for DND Active.',
    video: '/short-form/dnd-active-reel.mp4',
    poster: '/short-form/dnd-active-poster.jpg',
    link: 'https://www.instagram.com/reel/DgNcBoGyQkC/',
    linkLabel: 'On @dndactive.co',
  },
  study: {
    title: 'AI Animation Study',
    caption: 'A short character and voiceover test.',
    video: '/short-form/ai-animation.mp4',
    poster: '/short-form/ai-animation-poster.webp',
    link: 'https://vimeo.com/1252889217',
    linkLabel: 'Watch on Vimeo',
  },
};

export function ShortForm() {
  const [active, setActive] = useState<keyof typeof reels>('dnd');
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const playerRef = useRef<HTMLVideoElement>(null);
  const reel = reels[active];
  const isStudy = active === 'study';

  function switchReel() {
    playerRef.current?.pause();
    setPlaybackFailed(false);
    setActive(isStudy ? 'dnd' : 'study');
  }

  return (
    <section id="short-form" aria-label="Short form" className="w-full scroll-mt-20 border-b border-[#1A1A1A] bg-[#F9F9F7] text-[#1A1A1A]">
      <details
        open
        onToggle={({ currentTarget }) => {
          if (!currentTarget.open) playerRef.current?.pause();
        }}
        className="group mx-auto max-w-[1720px] px-4 sm:px-8"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[11px] font-bold tracking-[0.2em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-[13px] [&::-webkit-details-marker]:hidden">
          Short Form
          <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
        </summary>
        <div id="short-form-reel" className="border-t border-[#1A1A1A]/10 py-5 sm:py-6">
          <article
            id={isStudy ? 'ai-animation' : undefined}
            className="mx-auto grid max-w-[450px] grid-cols-[minmax(108px,0.8fr)_minmax(0,1.2fr)] items-center justify-items-start gap-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-8"
          >
            <div className="relative w-full max-w-[140px] justify-self-center rounded-[1.35rem] border border-[#383838] bg-[#202020] px-[4px] py-[7px] shadow-[0_6px_18px_#0002] before:pointer-events-none before:absolute before:left-1/2 before:top-[3px] before:h-px before:w-4 before:-translate-x-1/2 before:rounded-full before:bg-white/35">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1rem] bg-[#1A1A1A]">
                {playbackFailed ? (
                  <a
                    href={reel.video}
                    download
                    className="absolute inset-0 text-white focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
                  >
                    <img src={reel.poster} alt="" className="size-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-[#1A1A1A] px-2 py-2 text-center text-[11px]">
                      Download video (MP4)
                    </span>
                  </a>
                ) : (
                  <video
                    key={active}
                    ref={playerRef}
                    src={reel.video}
                    poster={reel.poster}
                    aria-label={reel.title}
                    width={270}
                    height={480}
                    controls
                    playsInline
                    preload="none"
                    onError={() => setPlaybackFailed(true)}
                    className="block size-full object-contain"
                  />
                )}
              </div>
            </div>
            <div>
              <div aria-live="polite" aria-atomic="true">
                <h2 className="font-project-title text-xl font-bold leading-tight tracking-tight sm:text-2xl">{reel.title}</h2>
                {!isStudy && <p className="mt-1 text-[13px] font-semibold">12M total views</p>}
                <p className="mt-1.5 text-[13px] leading-snug text-[#555555]">{reel.caption}</p>
                <a
                  href={reel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium underline decoration-[#91918d] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {reel.linkLabel}
                  <ArrowDownRight size={12} aria-hidden="true" />
                </a>
              </div>
              <button
                type="button"
                onClick={switchReel}
                aria-controls="short-form-reel"
                className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full text-[11px] font-semibold text-[#555555] hover:text-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span className="grid size-7 place-items-center rounded-full border border-[#1A1A1A]/25" aria-hidden="true">
                  {isStudy ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                </span>
                {isStudy ? 'Back to DND Active' : 'Next clip'}
              </button>
            </div>
          </article>
        </div>
      </details>
    </section>
  );
}
