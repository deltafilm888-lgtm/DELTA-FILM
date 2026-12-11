import React, { useState } from 'react';
import { StudioMark } from './StudioMark';
import { Copy, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const email = 'hello@delta-film.com';
  const phone = '+84 86 265 9753';
  const cleanPhoneDigits = phone.replace(/[^0-9]/g, '');

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="w-full bg-[#F9F9F7] py-16 sm:py-24 border-b border-[#1A1A1A]">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8">
        
        {/* Typographic Statement */}
        <div className="pb-8 sm:pb-14 border-b border-[#1A1A1A]">
          <h2 className="type-display text-[#1A1A1A] select-none">
            LET’S MAKE <br className="hidden sm:inline" />
            SOMETHING.
          </h2>
        </div>

        {/* Contact Links & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pt-10 sm:pt-14">
          
          {/* Email & Phone */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6">
              
              {/* Direct Email */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#1A1A1A]/10 pb-6 gap-4">
                <div>
                  <span className="section-label type-muted block mb-1">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="type-title hover:bg-black/5"
                  >
                    {email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] section-label flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'COPIED' : 'COPY EMAIL'}</span>
                  </button>
                </div>
              </div>

              {/* Direct Phone / WhatsApp */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#1A1A1A]/10 pb-6 gap-4">
                <div>
                  <span className="section-label type-muted block mb-1">
                    PHONE & WHATSAPP
                  </span>
                  <a
                    href={`https://wa.me/${cleanPhoneDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-title hover:bg-black/5"
                  >
                    {phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopyPhone}
                    className="px-3 py-1.5 border border-[#1A1A1A]/20 hover:border-[#1A1A1A] section-label flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPhone ? 'COPIED' : 'COPY NUMBER'}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Studio Brand Stamp */}
          <div className="lg:col-span-4 flex flex-col justify-end border-t lg:border-t-0 lg:border-l border-[#1A1A1A]/10 lg:pl-10 pt-6 lg:pt-0">
            <div id="lut-pack" className="mb-8 scroll-mt-24">
              <h3 className="type-title">DaVinci Resolve LUT pack</h3>
              <p className="mt-1 type-body type-muted">$10 at launch.</p>
              <a
                href="mailto:hello@delta-film.com?subject=DELTA%20LUT%20pack%20launch&amp;body=Hi%20Artem%2C%20please%20email%20me%20when%20the%20%2410%20Resolve%20LUT%20pack%20launches."
                className="inline-flex min-h-11 items-center type-body type-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Request a launch email
              </a>
            </div>
            <h3 className="flex flex-wrap items-center gap-3 section-label">
              <StudioMark className="h-auto w-10 shrink-0 sm:w-12" />
              DELTA FILM
            </h3>
          </div>

        </div>

      </div>
    </section>
  );
};
