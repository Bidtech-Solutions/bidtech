import { ArrowUpRight } from "lucide-react";

export type OfficeLocation = {
  id: string;
  city: string;
  address: string;
  mapsHref: string;
  embedSrc: string;
  iframeTitle: string;
  iframeOffsetClass?: string;
};

export function GmailIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M158 391v-142l-82-63V361q0 30 30 30z" />
      <path fill="#EA4335" d="M154 248l102 77l102-77v-98l-102 77l-102-77z" />
      <path fill="#34A853" d="M354 391v-142l82-63V361q0 30-30 30z" />
      <path fill="#C5221F" d="M76 188l82 63v-98l-30-23c-27-21-52 0-52 26z" />
      <path fill="#FBBC04" d="M436 188l-82 63v-98l30-23c27-21 52 0 52 26z" />
    </svg>
  );
}

export function getOfficeLocations(isEn: boolean): OfficeLocation[] {
  return [
    {
      id: "jakarta",
      city: isEn ? "Jakarta Office" : "Kantor Jakarta",
      address:
        "Wisma Bumiputera, Jl. Jend Sudirman Kav 75 Setiabudi No.02 Lt. 18, Kuningan, Jakarta Selatan 12910",
      mapsHref:
        "https://maps.google.com/?q=Wisma+Bumiputera+Jl+Jend+Sudirman+Kav+75+Setiabudi+Jakarta+Selatan",
      embedSrc:
        "https://maps.google.com/maps?width=100%25&height=100%25&hl=id&q=Wisma+Bumiputera+Jl+Jend+Sudirman+Kav+75+Setiabudi+Jakarta+Selatan&t=&z=15&ie=UTF8&output=embed",
      iframeTitle: isEn ? "Jakarta Office Map" : "Peta Lokasi Kantor Jakarta",
      iframeOffsetClass: "h-[calc(100%+260px)] -mt-[160px] -mb-[100px]",
    },
    {
      id: "batam",
      city: isEn ? "Batam Office" : "Kantor Batam",
      address:
        "King Business Centre, Blok A5 No.3, Kel. Belian, Kec. Batam Kota, Batam, 29464",
      mapsHref:
        "https://maps.google.com/?q=King+Business+Centre+Blok+A5+No.3+Belian+Batam+Kota+Batam",
      embedSrc:
        "https://maps.google.com/maps?width=100%25&height=100%25&hl=id&q=bidtech&t=&z=14&ie=UTF8&output=embed",
      iframeTitle: isEn ? "BidTech Batam Office Map" : "Peta Lokasi Kantor Batam",
      iframeOffsetClass: "h-[calc(100%+320px)] -mt-[220px] -mb-[100px]",
    },
  ];
}

type OfficeMapCardProps = {
  office: OfficeLocation;
  isEn: boolean;
  mapHeightClass?: string;
};

export function OfficeMapCard({
  office,
  isEn,
  mapHeightClass = "h-44 sm:h-48",
}: OfficeMapCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[18px] border-2 border-[#0f172a] bg-white shadow-[4px_5px_0_#0f172a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[5px_6px_0_#0f172a] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Realtime Interactive Google Maps Embed */}
      <div
        className={`relative w-full overflow-hidden border-b-[1.5px] border-[#0f172a] bg-slate-100 ${mapHeightClass}`}
      >
        <iframe
          title={office.iframeTitle}
          src={office.embedSrc}
          className={`w-full border-0 select-none pointer-events-auto ${
            office.iframeOffsetClass ?? "h-full"
          }`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Info Kantor + Tombol Pil Kuning Buka Google Maps */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <h3 className="font-[family-name:var(--font-inter),sans-serif] text-[15px] sm:text-base font-bold text-[#0f172a] leading-snug">
            {office.city}
          </h3>
          <a
            href={office.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border-[1.5px] border-[#0f172a] bg-[#fef08a] hover:bg-[#facc15] px-3.5 py-1 text-[11px] font-bold text-[#0f172a] shadow-[2px_2px_0_#0f172a] transition-colors"
          >
            <span>{isEn ? "Open Google Maps" : "Buka Google Maps"}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
          {office.address}
        </p>
      </div>
    </div>
  );
}
