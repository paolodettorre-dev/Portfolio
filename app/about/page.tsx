"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import CTASection from "@/components/CTASection";

const expertise = ["User Flows","Wireframing","Prototyping","UI Systems & Libraries","Product Design","Ideation & Concept","User Research","Usability Testing","Journey Maps","Mobile Design","Information Architecture","HTML/CSS"];

const experience = [
  { company: "Stealth Startup", role: "Senior Product Designer", location: "Remote", period: "2022–Present", description: "I helped the company design and build an intuitive and enjoyable project management platform. As part of the growth and monetisation team, I took a data driven approach to deliver the best experiences to increase retention, engagement, conversion and adoption." },
  { company: "Shortcut", role: "Senior Product Designer", location: "Remote", period: "2020–2022", description: "Designed core product features and onboarding experiences. Collaborated closely with engineering and product to ship high-quality work at pace." },
  { company: "Omada Health", role: "Product Designer", location: "San Francisco, CA", period: "2018–2020", description: "Led design for participant-facing features across diabetes prevention and management programs." },
  { company: "SAP", role: "UI/UX Designer", location: "Dublin, IE", period: "2017–2018", description: "Worked on enterprise UX projects within the SAP Fiori design system." },
  { company: "Together Digital", role: "Design Lead & Front-End Developer", location: "Dublin, IE", period: "2014–2017", description: "Led design and front-end development for client projects across branding and web." },
  { company: "Self-Employed", role: "Graphic & Web Designer", location: "Italy", period: "2012–2014", description: "Freelance graphic and web design for local businesses." },
];

const photos = ["#2a2a2a", "#1e1e2e", "#1a2a1a", "#2a1a1a"];

function PhotoCarousel() {
  const [current, setCurrent] = useState(0);
  return (
    <div>
      <div style={{ aspectRatio: "4/5", background: photos[current], borderRadius: "8px", overflow: "hidden", position: "relative" }}>
        <AnimatePresence mode="wait">
          <motion.div key={current} style={{ position: "absolute", inset: 0, background: photos[current] }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
        </AnimatePresence>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{current + 1}/{photos.length}</span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="arrow-btn" onClick={() => setCurrent(c => (c - 1 + photos.length) % photos.length)} style={{ background: "transparent", cursor: "pointer" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 12L4 7L9 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="arrow-btn" onClick={() => setCurrent(c => (c + 1) % photos.length)} style={{ background: "transparent", cursor: "pointer" }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2L10 7L5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function ExperienceRow({ job, index }: { job: typeof experience[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }} style={{ borderBottom: "1px solid var(--border)" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "grid", gridTemplateColumns: "24px 1fr 1fr 1fr auto", gap: "16px", padding: "20px 0", background: "transparent", border: "none", color: "var(--fg)", textAlign: "left", cursor: "pointer", alignItems: "center" }}>
        <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{index + 1}</span>
        <span style={{ fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>{job.company}</span>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{job.role}</span>
        <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{job.location}</span>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "0.8rem", color: open ? "var(--accent)" : "var(--muted)", whiteSpace: "nowrap" }}>{job.period}</span>
          <span style={{ fontSize: "1.2rem", color: open ? "var(--accent)" : "var(--muted)", transition: "transform 0.3s", display: "inline-block", transform: open ? "rotate(45deg)" : "rotate(0deg)", lineHeight: 1 }}>+</span>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} style={{ overflow: "hidden" }}>
            <div style={{ paddingLeft: "40px", paddingBottom: "20px", fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.7, maxWidth: "600px" }}>{job.description}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function About() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const expertiseRef = useRef(null);
  const expertiseInView = useInView(expertiseRef, { once: true, margin: "-80px" });
  const expRef = useRef(null);
  const expInView = useInView(expRef, { once: true, margin: "-80px" });

  return (
    <>
      <section ref={heroRef} style={{ padding: "140px 40px 80px", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "60px", alignItems: "start" }}>
        <motion.h1 className="section-heading" initial={{ opacity: 0, y: 50 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>About<br />Me</motion.h1>
        <motion.p style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em", textTransform: "uppercase", alignSelf: "center" }}
          initial={{ opacity: 0, y: 30 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}>
          Born and raised in Italy, I am driven by a passion for crafting ideas and bringing products to life.
        </motion.p>
      </section>

      <section style={{ padding: "0 40px 80px", display: "grid", gridTemplateColumns: "300px 1fr", gap: "60px", alignItems: "start" }}>
        <PhotoCarousel />
        <div style={{ paddingTop: "8px" }}>
          {["Hey, I am Paolo, a product designer with over 10 years of experience in the industry.",
            "After graduating from college, I packed my laptop (and snacks) and embarked on a job journey that took me far from home to cities across the world like Lisbon, Dublin and San Francisco. Living abroad presented me with an array of challenges and rewards that have sculpted my unique design perspective.",
            "During my career I had a chance to work in different environments and teams, spanning from design agencies, to corporates giants and dynamic startups. My expertise ranges from user-research, wireframes, product design and product vision. At present I'm working undercover at a stealth startup, shaping the future of the food industry.",
            "Beyond the pixels, I'm slappin da bass, indulging in a marathon of 'The Office', or trying to learn something new.",
          ].map((para, i) => (
            <motion.p key={i} style={{ fontSize: "0.85rem", color: i === 0 ? "var(--fg)" : "var(--muted)", lineHeight: 1.75, marginBottom: "16px" }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}>
              {para}
            </motion.p>
          ))}
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "0 40px" }} />

      <section ref={expertiseRef} style={{ padding: "80px 40px", display: "grid", gridTemplateColumns: "200px 1fr", gap: "60px" }}>
        <div>
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "20px" }}>Expertise</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {expertise.map((item, i) => (
              <motion.li key={item} style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 2, letterSpacing: "0.04em", textTransform: "uppercase" }}
                initial={{ opacity: 0, x: -20 }} animate={expertiseInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.05 }}>
                {item}
              </motion.li>
            ))}
          </ul>
        </div>
        <div>
          <motion.p style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em", textTransform: "uppercase", marginBottom: "32px" }}
            initial={{ opacity: 0, y: 30 }} animate={expertiseInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
            With a background in design and front-end, I love shaping the vision of a product, seeing it evolve from early wireframes to pixel perfect designs.
          </motion.p>
          <motion.p style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.8rem)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em", textTransform: "uppercase" }}
            initial={{ opacity: 0, y: 30 }} animate={expertiseInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}>
            I also collaborate very closely with engineers to craft ideas into beautiful and functional interfaces with motions and interactions.
          </motion.p>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "0 40px" }} />

      <section style={{ padding: "80px 40px" }}>
        <motion.h2 ref={expRef} className="section-heading" style={{ marginBottom: "48px" }}
          initial={{ opacity: 0, y: 40 }} animate={expInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          Work<br />&nbsp;&nbsp;Experience
        </motion.h2>
        <div style={{ display: "grid", gridTemplateColumns: "24px 1fr 1fr 1fr auto", gap: "16px", padding: "0 0 12px", borderBottom: "1px solid var(--border)" }}>
          {["", "Company", "Position", "Location", "Period"].map(h => (
            <span key={h} style={{ fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{h}</span>
          ))}
        </div>
        {experience.map((job, i) => <ExperienceRow key={job.company} job={job} index={i} />)}
      </section>

      <CTASection label="Let's Connect ↗" />
    </>
  );
}
