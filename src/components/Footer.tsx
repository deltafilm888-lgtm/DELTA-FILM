import { track } from '../analytics';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { StudioMark } from './StudioMark';

const contacts = [
  { id: 'email', label: 'Email', value: 'hello@delta-film.com', href: 'mailto:hello@delta-film.com', copyLabel: 'Copy email address', confirmation: 'Email copied.' },
  { id: 'phone', label: 'WhatsApp', value: '+84 86 265 9753', href: 'https://wa.me/84862659753', copyLabel: 'Copy phone number', confirmation: 'Phone number copied.' },
] as const;

const instagramUrl = 'https://instagram.com/film.delta';
const contactValueClass = 'min-w-0 break-words text-[clamp(1.25rem,5.65vw,2.125rem)] font-bold leading-tight tracking-tight hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 lg:text-[clamp(1.625rem,2.45vw,2.25rem)]';
const contactActionClass = 'section-label inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 border border-[#1A1A1A]/30 px-2.5 transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F9F7] focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-w-[110px] lg:min-w-11 xl:min-w-[110px]';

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
      track('contact_copy',{contact_channel:contact.id === 'email' ? 'email' : 'whatsapp',cta_location:'footer'});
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
        <div className="mt-5 grid gap-y-6 sm:mt-7 lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1.05fr)_minmax(0,0.8fr)] lg:gap-x-8">
          {contacts.map((contact) => (
            <div key={contact.id} className="min-w-0">
              <div className="section-label type-muted mb-1.5">{contact.label}</div>
              <div className="flex items-center justify-between gap-2 sm:gap-4">
                <a
                  href={contact.href}
                  onClick={()=>track('contact_click',{contact_channel:contact.id === 'email' ? 'email' : 'whatsapp',cta_location:'footer'})}
                  target={contact.id === 'phone' ? '_blank' : undefined}
                  rel={contact.id === 'phone' ? 'noopener noreferrer' : undefined}
                  className={contactValueClass}
                >
                  {contact.value}
                </a>
                <button
                  type="button"
                  aria-label={contact.copyLabel}
                  onClick={() => void copyContact(contact)}
                  className={contactActionClass}
                >
                  {copied === contact.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span className="hidden min-[365px]:inline lg:hidden xl:inline">{copied === contact.id ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ))}
          <div className="min-w-0">
            <div className="section-label type-muted mb-1.5">Instagram</div>
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <a
                href={instagramUrl}
                onClick={()=>track('instagram_click',{cta_location:'footer'})}
                target="_blank"
                rel="noopener noreferrer"
                className={contactValueClass}
              >
                @film.delta
              </a>
              <a
                href={instagramUrl}
                onClick={()=>track('instagram_click',{cta_location:'footer'})}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DELTA FILM on Instagram"
                title="Open Instagram"
                className={contactActionClass}
              >
                <StudioMark className="h-auto w-6" />
              </a>
            </div>
          </div>
        </div>
        <p role="status" className="sr-only">{feedback}</p>
      </div>
    </footer>
  );
}
