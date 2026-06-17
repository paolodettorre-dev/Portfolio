"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CTASection({ label = "Connect ↗" }: { label?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} style={{ padding: "80px 40px 60px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "40px", flexWrap: "wrap" }}>
      <motion.h2 className="section-heading"
        initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
        Want to<br />be in touch
      </motion.h2>
      <motion.a href="mailto:paolo.dettorre@storyblok.com" className="cta-btn"
        initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}>
        {label}
      </motion.a>
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", marginTop: "40px", opacity: 0.4, fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        <div style={{ display: "flex", gap: "16px" }}>
          {["Email ↗", "IG ↗", "Drib ↗", "Lin ↗"].map(s => <a key={s} href="#" style={{ color: "var(--fg)", textDecoration: "none" }}>{s}</a>)}
        </div>
        <span>© Paolo D&apos;Ettorre 2024. All rights reserved.</span>
      </div>
    </section>
  );
}
