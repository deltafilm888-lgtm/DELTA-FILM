import { track } from '../analytics';
import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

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
    title: 'AI Animation',
    caption: 'Short cartoon.',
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
    <section id="short-form" aria-label="Short form" className="w-full scroll-mt-20 border-t border-[#1A1A1A] bg-[#F9F9F7] text-[#1A1A1A]">
      <details
        open
        onToggle={({ currentTarget }) => {
          if (!currentTarget.open) playerRef.current?.pause();
        }}
        className="group mx-auto max-w-[1720px] px-4 sm:px-8"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 type-section-title focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
          Short Form
          <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
        </summary>
        <div id="short-form-reel" className="border-t border-[#1A1A1A]/10 py-5 sm:py-6">
          <article
            id={isStudy ? 'ai-animation' : undefined}
            className="mx-auto grid max-w-[450px] grid-cols-[minmax(129.6px,0.96fr)_minmax(0,1.04fr)] items-center justify-items-start gap-4 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-8 lg:max-w-[620px] lg:grid-cols-[239.2px_minmax(0,1fr)] lg:gap-10"
          >
            <div className="relative isolate w-full max-w-[168px] justify-self-center lg:max-w-[239.2px] rounded-[1.35rem] border border-[#4b4842] bg-[linear-gradient(145deg,#666159_0%,#34312d_28%,#171715_65%,#4b453e_100%)] px-[4px] py-[7px] shadow-[0_8px_21px_#0002,0_2px_5px_#0003]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-[1px] -z-10 rounded-[1.25rem] bg-[#070708] shadow-[inset_0_0_0_1px_#262522]">
                <span className="absolute -left-[3px] top-[17%] h-[8px] w-[2px] rounded-l-sm bg-[#4b4842]" />
                <span className="absolute -left-[3px] top-[24%] h-[13px] w-[2px] rounded-l-sm bg-[#4b4842]" />
                <span className="absolute -left-[3px] top-[32%] h-[13px] w-[2px] rounded-l-sm bg-[#4b4842]" />
                <span className="absolute -right-[3px] top-[28%] h-[19px] w-[2px] rounded-r-sm bg-[#4b4842]" />
              </div>
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1rem] bg-[#070708]">
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[5px] z-10 h-[8px] w-[29%] max-w-[34px] -translate-x-1/2 rounded-full bg-[#020203] shadow-[0_1px_2px_#0006]">
                  <span className="absolute right-[3px] top-1/2 size-[3px] -translate-y-1/2 rounded-full bg-[#242639] shadow-[inset_0_0_0_1px_#11121f]" />
                </div>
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
                    onPlaying={e=>{
                      if(e.currentTarget.dataset.played) return;
                      e.currentTarget.dataset.played='true';
                      track('video_start',{film_slug:isStudy ? 'ai-animation' : 'dnd-active'});
                    }}
                    onError={() => setPlaybackFailed(true)}
                    className="block size-full object-contain"
                  />
                )}
              </div>
            </div>
            <div className="grid w-full min-w-0 grid-rows-[10.5rem_44px] gap-2 sm:grid-rows-[8.75rem_44px]">
              <p role="status" className="sr-only">Showing {reel.title}</p>
              <div className="self-end" aria-live="polite" aria-atomic="true">
                <h2 className="type-title">{reel.title}</h2>
                {!isStudy && <p className="mt-1 section-label type-muted">12M total views</p>}
                <p className="mt-2 type-body type-muted">{reel.caption}</p>
                <a
                  href={reel.link}
                  onClick={()=>{if(!isStudy) track('instagram_click',{cta_location:'short_form'})}}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-ml-2 mt-2 inline-flex min-h-8 items-center gap-1 rounded-md px-2 type-body type-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {reel.linkLabel}
                  <ArrowUpRight size={12} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
              <button
                type="button"
                onClick={switchReel}
                aria-controls="short-form-reel"
                className="flex h-11 w-full max-w-[11.5rem] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 type-body type-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4 max-[359px]:text-[13px]!"
              >
                <span className="hidden size-[22px] shrink-0 place-items-center rounded-full border border-[#1A1A1A]/25 min-[390px]:grid sm:size-7" aria-hidden="true">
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
