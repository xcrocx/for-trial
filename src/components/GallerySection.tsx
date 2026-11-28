import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoItem } from '../data/birthdayContent';
import { birthdayContent } from '../data/birthdayContent';
import { FloralDivider } from './BotanicalMotifs';
import { SecretSpot } from './SecretMessageContext';

interface FlattenedPhoto extends PhotoItem {
  collectionTitle: string;
  collectionNumber: string;
}

export function GallerySection() {
  const { gallerySection, scatteredNotes } = birthdayContent;
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCollections = useMemo(() => {
    if (selectedCollection === 'all') return gallerySection.collections;
    return gallerySection.collections.filter((c) => c.id === selectedCollection);
  }, [gallerySection.collections, selectedCollection]);

  const flattenedPhotos = useMemo<FlattenedPhoto[]>(() => {
    return visibleCollections.flatMap((col) =>
      col.photos.map((photo) => ({
        ...photo,
        collectionTitle: col.title,
        collectionNumber: col.number,
      })),
    );
  }, [visibleCollections]);

  const activePhoto =
    lightboxIndex !== null ? flattenedPhotos[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null) return null;
      return (idx - 1 + flattenedPhotos.length) % flattenedPhotos.length;
    });
  }, [flattenedPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null) return null;
      return (idx + 1) % flattenedPhotos.length;
    });
  }, [flattenedPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  let runningOffset = 0;

  // Map a distinct Hinglish note beneath each collection header
  const collectionNotes = [
    scatteredNotes[8],
    scatteredNotes[4],
    scatteredNotes[5],
    scatteredNotes[11],
    scatteredNotes[9],
    scatteredNotes[14],
  ];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F9EDE7] px-4 py-20 text-[#3F0D1B] sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-2">
            <p className="text-xs font-medium tracking-[0.22em] text-[#72172E] uppercase">
              {gallerySection.eyebrow}
            </p>
            {/* Secret #7 */}
            <SecretSpot id={7} variant="heart" />
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#3F0D1B] sm:text-5xl">
            {gallerySection.title}
          </h2>
          <FloralDivider />
          <p className="text-sm text-[#72172E]/85 sm:text-base">
            {gallerySection.subtitle}
          </p>
        </motion.div>

        <div
          role="tablist"
          aria-label="Gallery collections"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCollection === 'all'}
            onClick={() => {
              setSelectedCollection('all');
              setLightboxIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${selectedCollection === 'all'
                ? 'bg-[#72172E] text-[#FFF7F2] shadow-md'
                : 'border border-[#72172E]/25 bg-[#FFF7F2] text-[#3F0D1B] hover:bg-[#F2D5D8]/45'
              }`}
          >
            All Collections (60)
          </button>

          {gallerySection.collections.map((col) => {
            const active = selectedCollection === col.id;
            return (
              <button
                key={col.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCollection(col.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${active
                    ? 'bg-[#72172E] text-[#FFF7F2] shadow-md'
                    : 'border border-[#72172E]/25 bg-[#FFF7F2] text-[#3F0D1B] hover:bg-[#F2D5D8]/45'
                  }`}
              >
                {col.number} · {col.title}
              </button>
            );
          })}
        </div>

        <div className="mt-14 space-y-20">
          {visibleCollections.map((collection, colIdx) => {
            const baseOffset = runningOffset;
            runningOffset += collection.photos.length;
            const noteLine = collectionNotes[colIdx % collectionNotes.length];

            return (
              <div key={collection.id} className="space-y-8">
                <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:items-end sm:text-left">
                  <div>
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#9B2240]">
                      COLLECTION {collection.number}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3F0D1B] sm:text-3xl">
                      {collection.title}
                    </h3>
                    <p className="mt-1 font-hand text-xl text-[#9B2240]">
                      “{noteLine}”
                    </p>
                  </div>
                  <p className="font-editorial text-xl italic text-[#72172E]">
                    “{collection.caption}”
                  </p>
                </div>

                <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 xl:columns-4">
                  {collection.photos.map((photo, idx) => {
                    const globalIdx = baseOffset + idx;
                    return (
                      <motion.div
                        key={photo.id}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
                        whileHover={{
                          rotate: 0,
                          scale: 1.025,
                          y: -4,
                          transition: { type: 'spring', stiffness: 280, damping: 18 },
                        }}
                        style={{ rotate: `${photo.rotation ?? 0}deg` }}
                        className="break-inside-avoid"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(globalIdx)}
                          aria-label={`Open ${photo.alt} in full screen`}
                          className="group block w-full cursor-pointer rounded-sm bg-white p-2.5 pb-5 text-left polaroid-shadow transition-shadow hover:shadow-2xl"
                        >
                          <div className="relative overflow-hidden bg-[#FFF7F2]">
                            <img
                              src={photo.src}
                              alt={photo.alt}
                              loading="lazy"
                              className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            {photo.hiddenHoverNote && (
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#2B0812]/90 via-[#3F0D1B]/75 to-transparent p-2.5 pt-7 text-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <p className="font-hand text-base leading-tight text-[#FFF7F2]">
                                  {photo.hiddenHoverNote}
                                </p>
                              </div>
                            )}
                          </div>
                          {photo.caption && (
                            <p className="mt-2.5 text-center font-hand text-lg text-[#72172E]">
                              {photo.caption}
                            </p>
                          )}
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.collectionTitle} photo viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1C040A]/94 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo lightbox"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFF7F2] transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFF7F2] transition hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFF7F2] transition hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-3xl flex-col items-center rounded-md bg-[#FFF7F2] p-3 pb-5 text-[#3F0D1B] shadow-2xl sm:p-4 sm:pb-6"
            >
              <div className="max-h-[68vh] overflow-hidden bg-[#F9EDE7]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="mt-3 flex w-full flex-col items-center justify-between gap-1 px-2 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="font-hand text-2xl text-[#72172E]">
                    {activePhoto.caption}
                  </p>
                  {activePhoto.hiddenHoverNote && (
                    <p className="font-hand text-base text-[#9B2240]">
                      ({activePhoto.hiddenHoverNote})
                    </p>
                  )}
                </div>
                <span className="text-xs font-medium tracking-widest text-[#9B2240] uppercase">
                  {activePhoto.collectionNumber} · {lightboxIndex + 1} /{' '}
                  {flattenedPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
