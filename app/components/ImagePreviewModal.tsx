"use client";

import { useEffect } from "react";

interface ImagePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  author: string;
  likes?: number;
  category?: string;
}

export default function ImagePreviewModal({
  isOpen,
  onClose,
  imageSrc,
  title,
  author,
  likes,
  category
}: ImagePreviewModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-800/80 border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 transition-all duration-300"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Content */}
      <div className="max-w-5xl w-full mx-4 flex flex-col items-center">
        <div className="relative max-h-[80vh] overflow-hidden rounded-xl">
          <img
            src={imageSrc}
            alt={title}
            className="max-w-full max-h-[70vh] object-contain rounded-xl"
          />
        </div>

        {/* Info bar */}
        <div className="mt-4 sm:mt-6 flex items-center gap-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white">{title}</h2>
          <span className="text-gray-500">by {author}</span>
          {category && (
            <span className={`text-xs px-3 py-1 rounded-full ${
              category === "art"
                ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
            }`}>
              {category}
            </span>
          )}
          {likes !== undefined && (
            <span className="text-gray-500 flex items-center gap-1">
              <svg className="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              {likes}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}