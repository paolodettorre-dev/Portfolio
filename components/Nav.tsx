"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "24px 40px",
      background: "linear-gradient(to bottom, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0) 100%)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <Link href="/" aria-label="Home">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L14 26M2 14H26M5.05 5.05L22.95 22.95M22.95 5.05L5.05 22.95" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </Link>
        <Link href="/" className="nav-link" style={{ opacity: pathname === "/" ? 1 : 0.5 }}>Work</Link>
        <Link href="/about" className="nav-link" style={{ opacity: pathname === "/about" ? 1 : 0.5 }}>About</Link>
      </div>
      <div style={{ display: "flex", gap: "20px" }}>
        {[
          { label: "Email", href: "mailto:paolo.dettorre@storyblok.com" },
          { label: "IG", href: "https://instagram.com", ext: true },
          { label: "Drib", href: "https://dribbble.com", ext: true },
          { label: "Lin", href: "https://linkedin.com", ext: true },
        ].map(l => (
          <a key={l.label} href={l.href} className="nav-link-ext"
            target={l.ext ? "_blank" : undefined} rel={l.ext ? "noopener noreferrer" : undefined}>
            {l.label} ↗
          </a>
        ))}
      </div>
    </nav>
  );
}
