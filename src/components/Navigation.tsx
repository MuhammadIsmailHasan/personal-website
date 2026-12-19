"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/content/site";
import { buttonStyles } from "./ui";

const linkStyles =
  "flex min-h-size-control items-center rounded-medium px-space-sm text-label text-text-secondary liquid-pill transition-quick focus-ring hover:text-text-primary";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Once the page moves under the bar, make the bar solid so the two stay apart.
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const links = [...navLinks, { label: "Contact", href: "#contact" }];

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="group sticky top-space-md z-10"
    >
      <nav
        aria-label="Main"
        className="liquid-card rounded-large bg-surface-card mx-auto flex max-w-content items-center justify-between py-space-sm pr-space-sm pl-space-lg transition-quick group-data-scrolled:bg-surface-menu"
      >
        <a
          href="#top"
          className="rounded-small text-label transition-quick focus-ring hover:text-text-accent"
        >
          {profile.shortName}
        </a>

        <ul className="hidden items-center gap-space-sm lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkStyles}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="hidden lg:block">
          <a href="#contact" className={buttonStyles.secondary}>
            Contact
          </a>
        </span>

        <span className="lg:hidden">
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className={buttonStyles.secondary}
          >
            {open ? "Close" : "Menu"}
          </button>
        </span>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-space-xs max-w-content rounded-large bg-surface-menu p-space-sm liquid-card lg:hidden"
      >
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setOpen(false)} className={linkStyles}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
