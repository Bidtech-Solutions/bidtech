export function ServicesCarouselOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden">
      {/* Blok modul bertumpuk kiri atas */}
      <svg viewBox="0 0 64 64" fill="none" className="absolute left-4 top-6 size-10 sm:left-8 sm:top-10 sm:size-12 lg:left-[8%] lg:size-14">
        <rect x="22" y="6" width="22" height="22" rx="3" fill="#0f172a" transform="translate(2 2)" />
        <rect x="22" y="6" width="22" height="22" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="2.4" />
        <rect x="6" y="32" width="22" height="22" rx="3" fill="#0f172a" transform="translate(2 2)" />
        <rect x="6" y="32" width="22" height="22" rx="3" fill="#a3e635" stroke="#0f172a" strokeWidth="2.4" />
        <rect x="34" y="32" width="22" height="22" rx="3" fill="#0f172a" transform="translate(2 2)" />
        <rect x="34" y="32" width="22" height="22" rx="3" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.4" />
      </svg>

      {/* Roda gigi kuning kanan atas */}
      <svg viewBox="0 0 48 48" fill="none" className="absolute right-4 top-8 size-9 sm:right-8 sm:top-12 sm:size-11 lg:right-[8%] lg:size-12">
        <path
          d="M21 4h6l1.2 5a15 15 0 0 1 4.2 1.7l4.4-2.7 4.2 4.2-2.7 4.4A15 15 0 0 1 39 21l5 1.2v6L39 29.4a15 15 0 0 1-1.7 4.2l2.7 4.4-4.2 4.2-4.4-2.7A15 15 0 0 1 27 39l-1.2 5h-6L18.6 39a15 15 0 0 1-4.2-1.7L10 40l-4.2-4.2 2.7-4.4A15 15 0 0 1 7 27l-5-1.2v-6L7 18.6a15 15 0 0 1 1.7-4.2L6 10l4.2-4.2 4.4 2.7A15 15 0 0 1 18.8 7L21 4Z"
          fill="#facc15"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="6" fill="#fafaf8" stroke="#0f172a" strokeWidth="2.2" />
      </svg>

      {/* Simbol kode (desktop) */}
      <span className="absolute left-[3%] top-[46%] hidden font-mono text-[44px] font-bold leading-none text-[#0f172a]/10 lg:block">{"{ }"}</span>
      <span className="absolute right-[3%] top-[44%] hidden font-mono text-[40px] font-bold leading-none text-[#45a02e]/20 lg:block">{"</>"}</span>

      {/* Garis putus-putus melengkung di belakang carousel */}
      <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[22%] hidden h-24 w-full sm:block">
        <path d="M-20 70 C 240 10, 480 110, 720 60 C 960 10, 1200 110, 1460 50" stroke="#0f172a" strokeOpacity="0.18" strokeWidth="1.6" strokeDasharray="3 9" strokeLinecap="round" />
      </svg>

      {/* Titik grid & tanda + */}
      <svg viewBox="0 0 14 14" fill="none" className="absolute bottom-[14%] left-6 hidden size-3.5 text-[#94a3b8] sm:block lg:left-[10%]">
        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 14 14" fill="none" className="absolute bottom-[18%] right-6 hidden size-3.5 text-[#94a3b8] sm:block lg:right-[10%]">
        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 40 40" fill="none" className="absolute bottom-[8%] right-[14%] hidden size-8 lg:block">
        <circle cx="8" cy="8" r="2" fill="#45a02e" />
        <circle cx="20" cy="8" r="2" fill="#45a02e" />
        <circle cx="32" cy="8" r="2" fill="#45a02e" />
        <circle cx="8" cy="20" r="2" fill="#45a02e" />
        <circle cx="20" cy="20" r="2" fill="#45a02e" />
        <circle cx="32" cy="20" r="2" fill="#45a02e" />
      </svg>
    </div>
  );
}
