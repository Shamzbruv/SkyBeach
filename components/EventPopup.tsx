"use client";

import Image from "next/image";
import { type MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EVENT_POPUP_ENDS_AT_MS, eventPopup, isEventPopupActive } from "@/lib/event-popup";
import { contact } from "@/lib/site-data";

const whatsappHref = `${contact.whatsapp}?text=${encodeURIComponent(eventPopup.whatsappMessage)}`;

const MAX_TIMEOUT_MS = 2 ** 31 - 1;

/** Re-checks at the end time, so a popup left open also disappears at midnight. */
function subscribeToEnd(onChange: () => void) {
  const remaining = EVENT_POPUP_ENDS_AT_MS - Date.now();
  if (remaining <= 0) return () => {};
  const timer = window.setTimeout(onChange, Math.min(remaining, MAX_TIMEOUT_MS));
  return () => window.clearTimeout(timer);
}
const readActive = () => isEventPopupActive(Date.now());
const serverActive = () => false;

/**
 * Event flyer shown on every full page load. The dismissal is deliberately not
 * stored, so a refresh shows it again; moving between pages does not, because
 * the root layout stays mounted.
 */
export function EventPopup() {
  const active = useSyncExternalStore(subscribeToEnd, readActive, serverActive);
  const [dismissed, setDismissed] = useState(false);

  if (!active || dismissed) return null;
  return <EventDialog onClose={() => setDismissed(true)} />;
}

function EventDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const close = () => dialogRef.current?.close();

  // The dialog has no padding of its own, so a click on it is a click on the backdrop.
  function onClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) close();
  }

  return (
    <dialog ref={dialogRef} className="event-popup" aria-label={eventPopup.title} onClose={onClose} onClick={onClick}>
      <div className="event-popup-card">
        <button type="button" className="event-popup-close" onClick={close} aria-label="Close">
          ✕
        </button>
        <Image {...eventPopup.image} alt={eventPopup.alt} loading="eager" unoptimized />
        <a
          className="event-popup-cta"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={close}
        >
          I will be there
        </a>
      </div>
    </dialog>
  );
}
