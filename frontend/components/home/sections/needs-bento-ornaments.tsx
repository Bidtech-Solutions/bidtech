export function NeedsBentoOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 mx-auto w-full max-w-[1440px]"
    >
      <svg viewBox="0 0 24 24" fill="none" className="absolute top-3 left-3 sm:top-5 sm:left-5 lg:top-7 lg:left-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 22V2H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute top-3 right-3 sm:top-5 sm:right-5 lg:top-7 lg:right-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 2H22V22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 lg:bottom-7 lg:left-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M2 2V22H22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 lg:bottom-7 lg:right-8 size-4 sm:size-5 lg:size-6 text-[#0f172a]">
        <path d="M22 2V22H2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>

      {/* Bintang kuning kanan atas */}
      <svg viewBox="0 0 48 48" fill="none" className="hidden lg:block absolute top-[9%] right-7 size-10">
        <path d="M25.5 5.5L29 16L39.5 11.5L34.5 21.5L45 25.5L34.5 29.5L39.5 39.5L29 35L25.5 45.5L21 35L10.5 39.5L15.5 29.5L5.5 25.5L15.5 21.5L10.5 11.5L21 16L25.5 5.5Z" fill="#0f172a" />
        <path d="M23.5 3.5L27 14L37.5 9.5L32.5 19.5L43 23.5L32.5 27.5L37.5 37.5L27 33L23.5 43.5L19 33L8.5 37.5L13.5 27.5L3.5 23.5L13.5 19.5L8.5 9.5L19 14L23.5 3.5Z" fill="#facc15" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
      </svg>

      {/* Bintang hijau kiri tengah */}
      <svg viewBox="0 0 48 48" fill="none" className="hidden lg:block absolute top-[52%] left-6 size-8">
        <path d="M23.5 3.5L27 14L37.5 9.5L32.5 19.5L43 23.5L32.5 27.5L37.5 37.5L27 33L23.5 43.5L19 33L8.5 37.5L13.5 27.5L3.5 23.5L13.5 19.5L8.5 9.5L19 14L23.5 3.5Z" fill="#45a02e" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>

      {/* Kotak biru kiri atas */}
      <svg viewBox="0 0 36 36" fill="none" className="hidden lg:block absolute top-[11%] left-7 size-7">
        <g transform="rotate(-14 18 18)">
          <rect x="8.5" y="8.5" width="21" height="21" rx="2" fill="#0f172a" />
          <rect x="6" y="6" width="21" height="21" rx="2" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
        </g>
      </svg>

      {/* Tanda + */}
      <svg viewBox="0 0 14 14" fill="none" className="hidden lg:block absolute top-[34%] left-9 size-3.5 text-[#94a3b8]">
        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 14 14" fill="none" className="hidden lg:block absolute top-[34%] right-9 size-3.5 text-[#94a3b8]">
        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 14 14" fill="none" className="hidden lg:block absolute top-[70%] right-9 size-3.5 text-[#94a3b8]">
        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      {/* Persegi arsir kiri bawah */}
      <svg viewBox="0 0 54 22" fill="none" className="hidden lg:block absolute bottom-[10%] left-7 h-auto w-12">
        <rect x="4" y="4" width="46" height="14" rx="1.5" fill="#0f172a" />
        <rect x="1.5" y="1.5" width="46" height="14" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <path d="M11 1.5L3 15.5M20 1.5L12 15.5M29 1.5L21 15.5M38 1.5L30 15.5M46.5 2.5L39 15.5" stroke="#0f172a" strokeWidth="1.6" />
      </svg>

      {/* Zig-zag kanan bawah */}
      <svg viewBox="0 0 52 20" fill="none" className="hidden lg:block absolute bottom-[10%] right-7 h-auto w-11 text-[#0f172a]">
        <path d="M3 14L13 5L24 15L36 5L49 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
