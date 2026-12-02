"use client";

export const HOME_SECTION_IDS = ["hero", "services", "featured-solutions", "mitra", "contact", "templates", "portfolio", "testimonials", "faq"] as const;

const HEADER_OFFSET = 104;

export function isHomePath(pathname: string | null) {
  if (!pathname) return true;
  const clean = pathname.replace(/\/+$/, "");
  return clean === "" || clean === "/id" || clean === "/en";
}

export function getSectionHref(hash: string, currentPathname?: string | null) {
  if (!hash.startsWith("#")) return hash;
  if (currentPathname?.startsWith("/en")) {
    return `/en${hash}`;
  }
  return `/id${hash}`;
}

export function scrollToSection(hash: string, behavior: ScrollBehavior = "smooth") {
  if (typeof window === "undefined" || !hash.startsWith("#")) return false;

  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;

  // Section di bawah layar memakai content-visibility:auto (tinggi masih perkiraan sebelum dirender).
  // Render penuh semua section dulu agar posisi tujuan dihitung dari tinggi asli dan tidak meleset.
  document.documentElement.classList.add("cv-off");

  // Posisi tujuan dihitung sama untuk Lenis (desktop) dan scroll bawaan (mobile).
  // Lenis diberi angka, bukan elemen, agar scroll-margin-top CSS tidak ikut ditambahkan
  // (sebelumnya desktop berhenti 88px lebih rendah dibanding mobile).
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

  if (window.__lenis && behavior !== "instant") {
    window.__lenis.scrollTo(top, { duration: 1.1 });
  } else {
    window.scrollTo({ top, behavior });
  }

  const nextUrl = `${window.location.pathname}${hash}`;
  if (window.location.hash !== hash) {
    window.history.pushState(null, "", nextUrl);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  return true;
}

export function isNavItemActive(href: string, pathname: string | null, activeSection: string) {
  const hashIndex = href.indexOf("#");

  if (hashIndex !== -1) {
    const hash = href.slice(hashIndex + 1);
    if (hash === "services" && pathname && /\/layanan(\/|$)/.test(pathname)) {
      return true;
    }
    return isHomePath(pathname) && activeSection === hash;
  }

  if (!pathname) return false;
  const cleanPath = pathname.replace(/\/+$/, "");
  const cleanHref = href.replace(/\/+$/, "");

  if (cleanHref === "/id" || cleanHref === "/en" || cleanHref === "") {
    return isHomePath(pathname);
  }

  if (cleanHref.endsWith("/layanan")) {
    return /\/layanan(\/|$)/.test(cleanPath);
  }

  return (
    cleanPath === cleanHref ||
    cleanPath === `/id${cleanHref}` ||
    cleanPath === `/en${cleanHref}` ||
    cleanPath.endsWith(cleanHref)
  );
}

export function getActiveHomeSection() {
  if (typeof window === "undefined") return "hero";

  const hashSection = window.location.hash.replace("#", "");
  if (HOME_SECTION_IDS.includes(hashSection as (typeof HOME_SECTION_IDS)[number])) {
    const target = document.getElementById(hashSection);
    const rect = target?.getBoundingClientRect();

    if (rect && Math.abs(rect.top - HEADER_OFFSET) < 48) {
      return hashSection as (typeof HOME_SECTION_IDS)[number];
    }
  }

  const checkpoint = window.innerHeight * 0.28 + HEADER_OFFSET;
  let activeSection: (typeof HOME_SECTION_IDS)[number] = "hero";

  for (const id of HOME_SECTION_IDS) {
    const element = document.getElementById(id);
    if (!element) continue;

    const rect = element.getBoundingClientRect();
    if (rect.top <= checkpoint) {
      activeSection = id;
    }
  }

  return activeSection;
}
