"use client";

export function BentoExperienceIcon({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="14"
        fill="#ffffff"
        fillOpacity="0.14"
        stroke="#ffffff"
        strokeOpacity="0.24"
        strokeWidth="1.4"
      />
      <path
        d="M24 9L36 13.8V22.8C36 30.2 30.9 36.1 24 38.5C17.1 36.1 12 30.2 12 22.8V13.8L24 9Z"
        fill="#ffffff"
        fillOpacity="0.22"
        stroke="#d9f99d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 18.2H25.2L29.8 23.6L25.2 29H19.5L24.1 23.6L19.5 18.2Z"
        fill="#ffffff"
      />
      <rect x="18.6" y="25.6" width="3.8" height="3.6" rx="1.1" fill="#bef264" />
    </svg>
  );
}

export function BentoSolutionsIcon({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#edf8eb" />
      <path
        d="M24 34L11.5 27.6L14.8 25.9L24 30.6L33.2 25.9L36.5 27.6L24 34Z"
        fill="#86efac"
      />
      <path
        d="M24 28.4L11.5 22L14.8 20.3L24 25L33.2 20.3L36.5 22L24 28.4Z"
        fill="#45a02e"
      />
      <path d="M24 11L36.5 17.2L24 23.4L11.5 17.2L24 11Z" fill="#1b5e1d" />
      <circle cx="35.5" cy="12.5" r="3.2" fill="#5fc94a" stroke="#edf8eb" strokeWidth="1.6" />
    </svg>
  );
}

export function BentoInHouseIcon({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#edf8eb" />
      <rect x="9" y="11" width="30" height="22" rx="5.5" fill="#1b5e1d" />
      <path
        d="M9 16.5C9 13.5 11.5 11 14.5 11H33.5C36.5 11 39 13.5 39 16.5V17.5H9V16.5Z"
        fill="#45a02e"
      />
      <circle cx="13.5" cy="14.3" r="1.2" fill="#d9f99d" />
      <circle cx="17.2" cy="14.3" r="1.2" fill="#ffffff" fillOpacity="0.8" />
      <path
        d="M18.5 22.2L15 25.2L18.5 28.2"
        stroke="#bef264"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.5 22.2L33 25.2L29.5 28.2"
        stroke="#bef264"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.6 21L22.4 29.4"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="18" y="35.5" width="12" height="2.6" rx="1.3" fill="#45a02e" />
    </svg>
  );
}

export function BentoScalableIcon({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#edf8eb" />
      <rect x="11" y="27" width="5.5" height="10" rx="2.2" fill="#86efac" />
      <rect x="19.5" y="22" width="5.5" height="15" rx="2.2" fill="#45a02e" />
      <rect x="28" y="16" width="5.5" height="21" rx="2.2" fill="#1b5e1d" />
      <path
        d="M12.5 22.5L21 15.5L26 19L35.5 11.5"
        stroke="#49ad00"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 11.2H36V16.7"
        stroke="#49ad00"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="35.8" cy="11.5" r="2.2" fill="#bef264" />
    </svg>
  );
}
