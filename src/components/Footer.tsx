import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { StudioMark } from './StudioMark';

const contacts = [
  { id: 'email', label: 'Email', value: 'hello@delta-film.com', href: 'mailto:hello@delta-film.com', copyLabel: 'Copy email address', confirmation: 'Email copied.' },
  { id: 'phone', label: 'WhatsApp', value: '+84 86 265 9753', href: 'https://wa.me/84862659753', copyLabel: 'Copy phone number', confirmation: 'Phone number copied.' },
] as const;

export function Footer() {
  const [copied, setCopied] = useState<(typeof contacts)[number]['id'] | null>(null);
  const [feedback, setFeedback] = useState('');
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyContact(contact: (typeof contacts)[number]) {
    window.clearTimeout(resetTimer.current);
    setFeedback('');
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopied(contact.id);
      setFeedback(contact.confirmation);
      resetTimer.current = window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
      setFeedback('Could not copy automatically. Select and copy the contact text.');
    }
  }

  return (
    <footer id="contact" className="w-full scroll-mt-20 border-t border-[#1A1A1A] bg-[#F9F9F7]">
      <div className="mx-auto max-w-[1720px] px-4 py-7 sm:px-8 sm:py-10">
        <h2 className="type-section-title">Let’s make something.</h2>
        <div className="mt-5 grid gap-y-6 sm:mt-7 lg:grid-cols-2 lg:gap-x-12">
          {contacts.map((contact) => (
            <div key={contact.id} className="min-w-0">
              <div className="section-label type-muted mb-1.5">{contact.label}</div>
              <div className="flex items-center justify-between gap-2 sm:gap-4">
                <a
                  href={contact.href}
                  target={contact.id === 'phone' ? '_blank' : undefined}
                  rel={contact.id === 'phone' ? 'noopener noreferrer' : undefined}
                  className="min-w-0 break-words text-[clamp(1.25rem,5.65vw,2.125rem)] font-bold leading-tight tracking-tight hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 lg:text-[clamp(1.625rem,2.45vw,2.25rem)]"
                >
                  {contact.value}
                </a>
                <button
                  type="button"
                  aria-label={contact.copyLabel}
                  onClick={() => void copyContact(contact)}
                  className="section-label inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 border border-[#1A1A1A]/30 px-2.5 transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-w-[110px]"
                >
                  {copied === contact.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span className="hidden min-[365px]:inline">{copied === contact.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 sm:mt-6">
          <a
            href="https://instagram.com/film.delta"
            aria-label="Instagram: @film.delta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 type-body type-muted hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            @film.delta
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <div role="img" aria-label="DELTA FILM">
            <StudioMark className="h-auto w-8 sm:w-9" />
          </div>
        </div>
        <p role="status" className="sr-only">{feedback}</p>
      </div>
    </footer>
  );
}
