"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = [
          ...(toggleRef.current ? [toggleRef.current] : []),
          ...menuRef.current.querySelectorAll<HTMLElement>("a,button"),
        ];
        const [firstEl, lastEl] = [items[0], items[items.length - 1]];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
          solid
            ? "bg-forest/95 py-2.5 shadow-[0_10px_30px_-15px_rgb(0_0_0_/_0.5)] backdrop-blur-xl"
            : "bg-gradient-to-b from-ink/60 to-transparent py-4 sm:py-5"
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <nav aria-label="Primary" className="container-x flex items-center justify-between gap-6">
          <a href="#home" aria-label={`${siteConfig.name} — back to top`} className="shrink-0">
            <Logo variant="light" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.8rem] font-medium tracking-wide transition-colors xl:px-4 ${
                    active === link.href ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ${
                      active === link.href ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href="#enquiry" className="btn btn-gold hidden min-h-11 px-5 sm:inline-flex">
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — a sibling of the header, because the header's backdrop-filter
          would otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="grain fixed inset-x-0 top-16 bottom-0 z-[45] overflow-y-auto bg-forest lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col justify-between py-8">
          <ul className="space-y-1">
            {navLinks.map((link, i) => (
              <li key={link.href} className="hero-in" style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-white/10 py-4 font-serif text-[1.9rem] text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-gold/80">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-4">
            <a href="#enquiry" onClick={() => setOpen(false)} className="btn btn-gold w-full">
              Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <a href="#supplier" onClick={() => setOpen(false)} className="btn btn-ghost w-full">
              Become a Sourcing Partner
            </a>
            <p className="pt-4 text-center text-xs tracking-[0.2em] text-white/50 uppercase">{siteConfig.statement}</p>
          </div>
        </div>
      </div>
    </>
  );
}
