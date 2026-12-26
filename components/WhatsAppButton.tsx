'use client';

// Floating WhatsApp button. It opens a short list of ready questions; each one
// opens WhatsApp with that message already typed, and the visitor taps send.
// The question links are plain wa.me links, so Analytics.tsx counts them as whatsapp_click.
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from './Analytics';
import './whatsapp-button.css';

const WHATSAPP = 'https://wa.me/966500518553';

const QUESTIONS: { label: string; message: string }[] = [
  { label: 'What services do you offer?', message: 'Hi Wide Wings Media, what services do you offer?' },
  { label: 'Can I get a price?', message: 'Hi Wide Wings Media, I would like a price for a project.' },
  { label: 'Can I see your past work?', message: 'Hi Wide Wings Media, can I see some of your past work?' },
  { label: 'I want to book a meeting', message: 'Hi Wide Wings Media, I would like to book a meeting.' },
  { label: 'Where is your office?', message: 'Hi Wide Wings Media, where is your office?' },
  { label: 'I have another question', message: 'Hi Wide Wings Media, I have a question.' },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus({ preventScroll: true });

    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const toggle = () => {
    if (!open) trackEvent('whatsapp_menu_open');
    setOpen(!open);
  };

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={rootRef}>
      {open && (
        <div ref={panelRef} id="wa-panel" className="wa-panel" role="dialog" aria-labelledby="wa-panel-title" tabIndex={-1}>
          <div className="wa-panel-head">
            <div>
              <p id="wa-panel-title" className="wa-panel-title">Chat with us on WhatsApp</p>
              <p className="wa-panel-sub">Choose a question to start</p>
            </div>
            <button type="button" className="wa-panel-close" onClick={close} aria-label="Close WhatsApp questions">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <ul className="wa-panel-list">
            {QUESTIONS.map((q) => (
              <li key={q.label}>
                <a href={`${WHATSAPP}?text=${encodeURIComponent(q.message)}`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                  <span>{q.label}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        className="wa-float"
        onClick={toggle}
        aria-label="Chat on WhatsApp"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? 'wa-panel' : undefined}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </button>
    </div>
  );
}
