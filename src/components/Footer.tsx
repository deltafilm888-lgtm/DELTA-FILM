import { StudioMark } from './StudioMark';

const linkClass = 'inline-flex min-h-11 items-center type-body type-muted hover:text-[#1A1A1A] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4';

export function Footer() {
  return (
    <footer id="contact" className="w-full scroll-mt-20 border-t border-[#1A1A1A] bg-[#F9F9F7]">
      <div className="mx-auto grid max-w-[1720px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 px-4 py-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8 sm:px-8">
        <h2 className="type-title">Let’s make something.</h2>
        <nav aria-label="Contact links" className="col-span-2 flex min-w-0 flex-wrap gap-x-5 md:col-span-1 md:justify-center md:gap-x-7">
          <a href="mailto:hello@delta-film.com" className={linkClass}>
            hello@delta-film.com
          </a>
          <a
            href="https://wa.me/84862659753"
            aria-label="WhatsApp: +84 86 265 9753"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            +84 86 265 9753
          </a>
          <a
            href="https://instagram.com/film.delta"
            aria-label="Instagram: @film.delta"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            @film.delta
          </a>
        </nav>
        <div role="img" aria-label="DELTA FILM" className="col-start-2 row-start-1 justify-self-end md:col-start-3">
          <StudioMark className="h-auto w-8 sm:w-9" />
        </div>
      </div>
    </footer>
  );
}
