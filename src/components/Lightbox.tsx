import { useEffect, useRef } from 'react';

export type LightboxItem = { src: string; caption: string };

export default function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const prev = () => onIndex((index - 1 + n) % n);
  const next = () => onIndex((index + 1) % n);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      before?.focus?.();
    };
  }, []);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  const item = items[index];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={onClose}>
      <div className="lb__bar" onClick={e => e.stopPropagation()}>
        <span className="lb__count">
          {index + 1} / {n}
        </span>
        <button ref={closeRef} className="btn btn--sm btn--primary" onClick={onClose}>
          Close
        </button>
      </div>
      <button className="lb__arrow lb__arrow--l" aria-label="Previous" onClick={e => (e.stopPropagation(), prev())}>
        ‹
      </button>
      <figure className="lb__fig" onClick={e => e.stopPropagation()}>
        <img src={item.src} alt={item.caption} />
        <figcaption>{item.caption}</figcaption>
      </figure>
      <button className="lb__arrow lb__arrow--r" aria-label="Next" onClick={e => (e.stopPropagation(), next())}>
        ›
      </button>
    </div>
  );
}
