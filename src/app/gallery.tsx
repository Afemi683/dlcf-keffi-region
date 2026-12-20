"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";

type GalleryCategoryId =
  | "worship"
  | "bible-study"
  | "prayer"
  | "outreach"
  | "conferences"
  | "fellowship";

type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategoryId;
  date?: string;
  description?: string;
  layout: "feature" | "landscape" | "portrait" | "standard";
  isPlaceholder: boolean;
};

type VideoHighlight = {
  id: string;
  title: string;
  youtubeUrl: string;
  description?: string;
  thumbnail?: string;
};

const categories: { id: "all" | GalleryCategoryId; label: string }[] = [
  { id: "all", label: "All Photos" },
  { id: "worship", label: "Worship Services" },
  { id: "bible-study", label: "Bible Study" },
  { id: "prayer", label: "Prayer Meetings" },
  { id: "outreach", label: "Evangelism & Outreach" },
  { id: "conferences", label: "Conferences & Special Programmes" },
  { id: "fellowship", label: "Fellowship Activities" },
];

const categoryLabels: Record<GalleryCategoryId, string> = {
  worship: "Worship Services",
  "bible-study": "Bible Study",
  prayer: "Prayer Meetings",
  outreach: "Evangelism & Outreach",
  conferences: "Conferences & Special Programmes",
  fellowship: "Fellowship Activities",
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "worship-service",
    src: "/gallery/worship-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region worship service photograph",
    title: "Gathered in Worship",
    category: "worship",
    description: "Replace this illustration with an approved photograph from a worship service.",
    layout: "feature",
    isPlaceholder: true,
  },
  {
    id: "scripture-study",
    src: "/gallery/bible-study-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region Bible study photograph",
    title: "Search the Scriptures",
    category: "bible-study",
    description: "Replace this illustration with an approved photograph from a Bible study.",
    layout: "portrait",
    isPlaceholder: true,
  },
  {
    id: "prayer-meeting",
    src: "/gallery/prayer-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region prayer meeting photograph",
    title: "A Time of Prayer",
    category: "prayer",
    description: "Replace this illustration with an approved photograph from a prayer meeting.",
    layout: "standard",
    isPlaceholder: true,
  },
  {
    id: "campus-outreach",
    src: "/gallery/outreach-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region evangelism photograph",
    title: "Sharing the Good News",
    category: "outreach",
    description: "Replace this illustration with an approved photograph from an outreach.",
    layout: "landscape",
    isPlaceholder: true,
  },
  {
    id: "special-programme",
    src: "/gallery/conference-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region conference photograph",
    title: "Special Programmes",
    category: "conferences",
    description: "Replace this illustration with an approved photograph from a special programme.",
    layout: "standard",
    isPlaceholder: true,
  },
  {
    id: "fellowship-community",
    src: "/gallery/fellowship-placeholder.jpg",
    alt: "Illustrated placeholder for a DLCF Keffi Region fellowship photograph",
    title: "Growing Together",
    category: "fellowship",
    description: "Replace this illustration with an approved photograph from a fellowship activity.",
    layout: "portrait",
    isPlaceholder: true,
  },
];

export const videoHighlights: VideoHighlight[] = [];

function GalleryPhotoCard({
  photo,
  onOpen,
}: {
  photo: GalleryPhoto;
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      className={`gallery-card gallery-card--${photo.layout}`}
      type="button"
      aria-label={`Open ${photo.title}, ${categoryLabels[photo.category]}${photo.isPlaceholder ? ", photo placeholder" : ""}`}
      onClick={onOpen}
    >
      <span className="gallery-card-image">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
          loading="lazy"
        />
      </span>
      {photo.isPlaceholder && (
        <span className="gallery-placeholder-badge">Photo placeholder</span>
      )}
      <span className="gallery-card-caption">
        <span>{categoryLabels[photo.category]}</span>
        <strong>{photo.title}</strong>
        <span className="gallery-card-open" aria-hidden="true">View photo ↗</span>
      </span>
    </button>
  );
}

function VideoGallery({ videos }: { videos: VideoHighlight[] }) {
  return (
    <section className="gallery-video-section" aria-labelledby="gallery-video-title">
      <div className="gallery-video-heading">
        <div>
          <p className="phase2-eyebrow">Watch and revisit</p>
          <h3 id="gallery-video-title">Videos &amp; Programme Highlights</h3>
        </div>
        <p>Moments from our services and special programmes, gathered in one place.</p>
      </div>
      {videos.length > 0 ? (
        <div className="gallery-video-grid">
          {videos.map((video) => (
            <a
              className="gallery-video-card"
              href={video.youtubeUrl}
              key={video.id}
              target="_blank"
              rel="noreferrer"
            >
              <span className="gallery-video-thumbnail">
                {video.thumbnail ? (
                  <Image
                    src={video.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width: 680px) 100vw, 50vw"
                    loading="lazy"
                  />
                ) : (
                  <span className="gallery-video-play" aria-hidden="true">▶</span>
                )}
              </span>
              <strong>{video.title}</strong>
              {video.description && <span>{video.description}</span>}
              <span className="gallery-video-link">Watch on YouTube ↗</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="gallery-video-empty">
          <span className="gallery-video-empty-icon" aria-hidden="true">▶</span>
          <div>
            <strong>Video highlights are coming soon</strong>
            <p>
              Approved YouTube links can be added here when programme videos are available.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategoryId>("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const previousOverflowRef = useRef("");
  const touchStartXRef = useRef<number | null>(null);

  const visiblePhotos =
    activeCategory === "all"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeCategory);
  const activePhoto =
    activePhotoIndex === null ? null : visiblePhotos[activePhotoIndex] ?? null;

  useEffect(() => {
    if (activePhotoIndex === null) {
      if (wasOpenRef.current) {
        triggerButtonRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    if (!wasOpenRef.current) {
      previousOverflowRef.current = document.body.style.overflow;
      closeButtonRef.current?.focus();
      wasOpenRef.current = true;
    }
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setActivePhotoIndex(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActivePhotoIndex((index) =>
          index === null ? null : (index - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActivePhotoIndex((index) =>
          index === null ? null : (index + 1) % visiblePhotos.length,
        );
      } else if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled])",
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, [activePhotoIndex, visiblePhotos.length]);

  function openPhoto(index: number, event: MouseEvent<HTMLButtonElement>) {
    triggerButtonRef.current = event.currentTarget;
    setActivePhotoIndex(index);
  }

  function showPrevious() {
    setActivePhotoIndex((index) =>
      index === null ? null : (index - 1 + visiblePhotos.length) % visiblePhotos.length,
    );
  }

  function showNext() {
    setActivePhotoIndex((index) =>
      index === null ? null : (index + 1) % visiblePhotos.length,
    );
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartXRef.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(distance) < 55) return;
    if (distance > 0) showPrevious();
    else showNext();
  }

  return (
    <section id="gallery" className="phase2-gallery phase2-section" aria-labelledby="gallery-title">
      <div className="phase2-heading gallery-heading">
        <p className="phase2-eyebrow">Life together in Keffi</p>
        <h2 id="gallery-title">Photo &amp; Media Gallery</h2>
        <p className="phase2-heading-description">
          A glimpse into worship, learning, prayer and fellowship across our region.
        </p>
      </div>

      <div className="gallery-filter-list" role="group" aria-label="Filter gallery photos">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory === category.id}
            className={`gallery-filter${activeCategory === category.id ? " is-active" : ""}`}
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            type="button"
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid" aria-live="polite">
        {visiblePhotos.map((photo, index) => (
          <GalleryPhotoCard
            key={photo.id}
            photo={photo}
            onOpen={(event) => openPhoto(index, event)}
          />
        ))}
      </div>

      <VideoGallery videos={videoHighlights} />

      {activePhoto && activePhotoIndex !== null && (
        <div
          aria-labelledby="gallery-lightbox-title"
          aria-modal="true"
          className="gallery-lightbox"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActivePhotoIndex(null);
          }}
          ref={dialogRef}
          role="dialog"
          tabIndex={-1}
        >
          <button
            aria-label="Close photo viewer"
            className="gallery-lightbox-close"
            onClick={() => setActivePhotoIndex(null)}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
          <button
            aria-label="Previous photo"
            className="gallery-lightbox-nav gallery-lightbox-previous"
            onClick={showPrevious}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>

          <div className="gallery-lightbox-content">
            <div
              className="gallery-lightbox-image"
              onTouchEnd={handleTouchEnd}
              onTouchStart={(event) => {
                touchStartXRef.current = event.touches[0].clientX;
              }}
            >
              <Image
                alt={activePhoto.alt}
                fill
                key={activePhoto.id}
                loading="eager"
                sizes="(max-width: 900px) 100vw, 78vw"
                src={activePhoto.src}
              />
            </div>
            <div className="gallery-lightbox-info">
              <p className="gallery-lightbox-category">
                {categoryLabels[activePhoto.category]}
              </p>
              <h3 id="gallery-lightbox-title">{activePhoto.title}</h3>
              {activePhoto.date && <time>{activePhoto.date}</time>}
              {activePhoto.description && <p>{activePhoto.description}</p>}
              {activePhoto.isPlaceholder && (
                <span className="gallery-lightbox-placeholder">
                  Illustrative placeholder — not a photograph of an actual event.
                </span>
              )}
            </div>
          </div>

          <button
            aria-label="Next photo"
            className="gallery-lightbox-nav gallery-lightbox-next"
            onClick={showNext}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </section>
  );
}
