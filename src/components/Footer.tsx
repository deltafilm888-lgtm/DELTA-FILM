import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#F9F9F7] py-6 border-t border-[#1A1A1A] type-meta type-muted">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Links */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-10 font-mono-spec">
          <a
            href="mailto:hello@delta-film.com"
            className="hover:bg-black/5 focus-visible:outline-2 inline-flex items-center"
          >
            hello@delta-film.com
          </a>
          <a
            href="https://wa.me/84862659753"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-black/5 focus-visible:outline-2 inline-flex items-center"
          >
            +84 86 265 9753
          </a>
          <a
            href="https://instagram.com/film.delta"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-black/5 focus-visible:outline-2 inline-flex items-center"
          >
            @film.delta
          </a>
        </div>

        {/* Center / Right Copyright */}
        <div className="flex items-center gap-6">
          <div className="section-label">
            © {currentYear} DELTA FILM
          </div>
          <button
            onClick={scrollToTop}
            className="section-label cursor-pointer hover:bg-black/5 focus-visible:outline-2"
          >
            [ TOP ↑ ]
          </button>
        </div>

      </div>
    </footer>
  );
};
