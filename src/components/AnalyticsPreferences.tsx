import {useEffect, useRef, useState} from 'react';
import {applyChoice, preference, preferenceKey, saveChoice} from '../analytics';

export function AnalyticsPreferences() {
  const [panel, setPanel] = useState<'first'|'edit'|null>(null);
  const edit = useRef<HTMLButtonElement>(null);
  const notice = useRef<HTMLElement>(null);
  useEffect(() => {
    function sync() {
      const choice = preference();
      setPanel(choice ? null : 'first');
      applyChoice(choice);
    }
    sync();
    const onChange = (e:StorageEvent) => { if (e.key === preferenceKey || e.key === null) sync(); };
    const onReturn = (e:PageTransitionEvent) => { if (e.persisted) sync(); };
    window.addEventListener('storage',onChange);
    window.addEventListener('pageshow',onReturn);
    return () => {
      window.removeEventListener('storage',onChange);
      window.removeEventListener('pageshow',onReturn);
    };
  },[]);
  useEffect(()=>{if (panel === 'edit') notice.current?.focus({preventScroll:true});},[panel]);

  function choose(value: 'allow'|'decline') {
    saveChoice(value);
    setPanel(null);
    if (panel === 'edit') edit.current?.focus({preventScroll:true});
  }
  const button = 'min-h-11 cursor-pointer border border-white/50 px-5 text-sm font-bold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2';
  return <>
    <div className="mx-auto flex w-full max-w-[1720px] items-center gap-6 px-4 pb-4 text-sm font-semibold sm:px-8">
      <a href="/privacy.html" className="inline-flex min-h-11 items-center hover:underline">Privacy</a>
      <button type="button" ref={edit} className="min-h-11 cursor-pointer hover:underline" aria-expanded={Boolean(panel)}
        onClick={()=>setPanel('edit')}>Cookie settings</button>
    </div>
    {panel && <aside aria-label="Analytics preferences" ref={notice} tabIndex={-1}
      className="sticky bottom-0 z-30 bg-[#131715] text-[#F4F3EB] outline-none">
      <div className="mx-auto flex max-w-[1720px] flex-col gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:gap-7 sm:px-8">
        <p className="max-w-[66ch] text-[15px] leading-snug">
          Allow Google Analytics cookies to help us see which films people watch and how they reach us?{' '}
          <a href="/privacy.html" className="underline underline-offset-2">Details</a>
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2">
          <button type="button" className={button} onClick={()=>choose('decline')}>Decline</button>
          <button type="button" className={button} onClick={()=>choose('allow')}>Allow</button>
        </div>
      </div>
    </aside>}
  </>;
}
