"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import CTASection from "@/components/CTASection";

const projects = [
  { id: "quickstart-guide", title: "Quickstart Guide", description: "An onboarding checklist tailored to the user's role and needs as they get started with Shortcut.", color: "#b8dff0" },
  { id: "health-goals", title: "Health Goals", description: "Helping participants with diabetes to setup, plan, track and reflect on personalized SMART goals.", color: "#1a1a2e" },
  { id: "provider-data-sharing", title: "Provider Data Sharing", description: "Helping participants with diabetes to setup, plan, track and reflect on personalized SMART goals.", color: "#6b4ee6" },
  { id: "omada-onboarding", title: "Omada Onboarding", description: "An onboarding checklist tailored to the user's role and needs as they get started with Shortcut.", color: "#e8c4d8" },
];

function ProjectCard({ p, i }: { p: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}>
      <Link href={`/work/${p.id}`} className="project-card">
        <div className="project-card-img" style={{ background: p.color }} />
        <div style={{ padding: "20px 20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>{p.title}</h3>
            <span className="arrow-btn">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.5 }}>{p.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Home() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const worksRef = useRef(null);
  const worksInView = useInView(worksRef, { once: true, margin: "-100px" });
  return (
    <>
      <section ref={ref} style={{ minHeight: "100vh", padding: "140px 40px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 60px", alignItems: "start", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "70%", background: "#1a1a1a", zIndex: 0 }} />
        <motion.h1 className="display-heading" style={{ gridColumn: "1 / -1", position: "relative", zIndex: 1, marginBottom: "48px" }}
          initial={{ opacity: 0, y: 60 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}>
          I am a product designer<br />
          with <span className="accent-underline">over 10 years</span> of<br />
          experience in the design<br />
          industry building<br />
          products that solve real<br />
          user needs.
        </motion.h1>
        <motion.p style={{ position: "relative", zIndex: 1, fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7, maxWidth: "300px" }}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}>
          Ciao, I am Paolo D&apos;Ettorre, a product designer made in Italy. I combine my background in branding, front-end and UX/UI to design human-centred solutions that spark joy and people love. Currently shaping the future of the food industry.
        </motion.p>
      </section>

      <section style={{ padding: "0 40px 80px" }}>
        <motion.h2 ref={worksRef} className="section-heading" style={{ marginBottom: "48px" }}
          initial={{ opacity: 0, y: 40 }} animate={worksInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}>
          Selected<br />Work
        </motion.h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </section>

      <CTASection />
    </>
  );
}
