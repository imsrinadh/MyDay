import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './PhotoMemoriesGallery.css';

export function PhotoMemoriesGallery({ memories, recipientName }) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(null);

  const validMemories = Array.isArray(memories)
    ? memories.filter((item) => Boolean(item && item.url))
    : [];

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + validMemories.length) % validMemories.length
        );
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % validMemories.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, validMemories.length]);

  if (validMemories.length === 0) {
    return null;
  }

  const activePhoto =
    selectedIndex !== null ? validMemories[selectedIndex] : null;

  return (
    <div className="lm-memories-gallery" aria-label="Little memories gallery">
      <p className="lm-memories-gallery__title">Little Memories</p>

      <div className="lm-memories-gallery__grid">
        {validMemories.map((memory, idx) => (
          <motion.button
            key={memory.id || idx}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="lm-memories-gallery__card"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label={`View memory photograph ${idx + 1}${
              memory.caption ? `: ${memory.caption}` : ''
            }`}
          >
            <span className="lm-memories-gallery__img-wrap">
              <img
                src={memory.url}
                alt={memory.caption || `Birthday memory ${idx + 1} for ${recipientName}`}
              />
            </span>
            {memory.caption && (
              <span className="lm-memories-gallery__caption">{memory.caption}</span>
            )}
          </motion.button>
        ))}
      </div>

      {activePhoto && (
        <div
          className="lm-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Memory photograph viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lm-lightbox__panel"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="lm-lightbox__close"
              aria-label="Close memory viewer"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="lm-lightbox__media">
              <img
                src={activePhoto.url}
                alt={
                  activePhoto.caption ||
                  `Memory photograph ${selectedIndex + 1} for ${recipientName}`
                }
              />
            </div>

            {activePhoto.caption && (
              <p className="lm-handwritten lm-lightbox__caption">
                {activePhoto.caption}
              </p>
            )}

            {validMemories.length > 1 && (
              <div className="lm-lightbox__nav">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + validMemories.length) % validMemories.length
                    )
                  }
                  className="lm-lightbox__nav-btn"
                  aria-label="Previous memory photograph"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="lm-lightbox__counter">
                  {selectedIndex + 1} of {validMemories.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % validMemories.length)
                  }
                  className="lm-lightbox__nav-btn"
                  aria-label="Next memory photograph"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
