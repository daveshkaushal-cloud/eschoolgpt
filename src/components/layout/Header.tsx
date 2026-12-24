"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

function Wordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" aria-label="E-School Bareilly — home" className="group flex shrink-0 items-center gap-3">
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-edge bg-navy-950 font-heading text-lg font-extrabold tracking-tight text-ivory-50 transition-colors group-hover:bg-accent-600"
      >
        E
      </span>
      <span className="whitespace-nowrap leading-none">
        <span
          className={cn(
            "block font-heading text-[1.05rem] font-bold tracking-tight",
            onDark ? "text-ivory-50" : "text-navy-950"
          )}
        >
          E-SCHOOL
        </span>
        <span
          className={cn(
            "mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.24em]",
            onDark ? "text-navy-300" : "text-navy-400"
          )}
        >
          Bareilly
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-ivory-50/96 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-navy-200/70 shadow-nav" : "border-navy-200/40"
        )}
      >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Wordmark />

        {/* ---------------- Desktop navigation ---------------- */}
        <nav aria-label="Primary" className="hidden min-w-0 flex-1 justify-end lg:block">
          <ul className="flex min-w-0 items-center gap-0.5">
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block whitespace-nowrap rounded-edge px-2 py-2 text-[0.84rem] font-medium transition-colors xl:px-3 xl:text-[0.9rem]",
                        active
                          ? "text-accent-600"
                          : "text-navy-700 hover:bg-navy-50 hover:text-navy-950"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = openMenu === item.label;
              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(isOpen ? null : item.label)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setOpenMenu(null);
                      }}
                      className={cn(
                        "flex whitespace-nowrap items-center gap-1 rounded-edge px-2 py-2 text-[0.84rem] font-medium transition-colors xl:px-3 xl:text-[0.9rem]",
                        active || isOpen
                          ? "text-accent-600"
                          : "text-navy-700 hover:bg-navy-50 hover:text-navy-950"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-3.5 text-navy-400 transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  <div
                    className={cn(
                      "absolute left-0 top-full min-w-64 pt-3 transition-[visibility,opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    )}
                  >
                    <div className="overflow-hidden rounded-tile border border-navy-200/70 bg-ivory-50 shadow-lift">
                      <ul className="p-1.5">
                        {item.children.map((child) => (
                          <li key={child.href + child.label}>
                            <Link
                              href={child.href}
                              className="group flex flex-col rounded-edge px-3 py-2.5 transition-colors hover:bg-navy-50"
                            >
                              <span className="text-[0.88rem] font-semibold text-navy-900 group-hover:text-accent-600">
                                {child.label}
                              </span>
                              {child.description ? (
                                <span className="mt-0.5 text-[0.78rem] leading-snug text-navy-500">
                                  {child.description}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile-only trigger (desktop nav already ends with Contact) */}
        <button
          type="button"
          className="grid size-10 place-items-center rounded-edge border border-navy-200/70 text-navy-800 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      </header>

      {/* ---------------- Mobile panel ----------------
          Rendered OUTSIDE the blurred sticky header: backdrop-filter creates a
          containing block that would otherwise collapse this fixed layer. */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ivory-50 transition-[visibility,opacity] duration-200 md:top-[4.5rem] lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-navy-200/60 border-y border-navy-200/60">
            {primaryNav.map((item) =>
              !item.children ? (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block py-4 font-heading text-lg font-semibold",
                      isActive(item.href) ? "text-accent-600" : "text-navy-900"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ) : (
                <li key={item.label} className="py-1">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-heading text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className="size-4 text-navy-400 transition-transform duration-300 group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-3 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="block border-l border-navy-200 py-2 pl-4 text-[0.95rem] text-navy-600 transition-colors hover:text-accent-600"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              )
            )}
          </ul>

          <Link
            href="/contact"
            className="mt-8 block rounded-edge bg-navy-950 px-4 py-3.5 text-center font-heading font-semibold text-ivory-50 transition-colors hover:bg-accent-600"
          >
            Enquire Now
          </Link>
          <p className="mt-4 text-center text-sm text-navy-500">
            Technology education · Bareilly, Uttar Pradesh
          </p>
        </nav>
      </div>
    </>
  );
}
