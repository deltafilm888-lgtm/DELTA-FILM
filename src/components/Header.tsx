import React from 'react';
import { StudioMark } from './StudioMark';

interface HeaderProps {
  onScrollToWork?: () => void;
  onScrollToContact?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onScrollToWork, onScrollToContact }) => {
  return (
    <header className="w-full bg-[#F9F9F7] border-b border-[#1A1A1A] sticky top-0 z-40">
      <div className="max-w-[1720px] mx-auto px-3 min-[380px]:px-4 sm:px-8 py-2 sm:py-3 flex items-center justify-between gap-3 section-label text-[#1A1A1A]">
        {/* Left Branding */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <a href="/" aria-label="DELTA FILM home" className="flex h-11 w-11 shrink-0 items-center sm:h-12 sm:w-12">
            <StudioMark className="h-auto w-9 sm:w-11" />
          </a>
          <span className="min-w-0">
            ARTEM SAMBURA
          </span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">
            DELTA FILM
          </span>
        </div>

        {/* Right Studio Title & Navigation */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-6 whitespace-nowrap">
          <a
            href="#selected-work"
            onClick={onScrollToWork}
            className="hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
          >
            SELECTED WORKS
          </a>
          <a
            href="#contact"
            onClick={onScrollToContact}
            className="hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
          >
            CONTACT
          </a>
        </div>
      </div>
    </header>
  );
};
