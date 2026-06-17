export default function WorkPage({ params }: { params: { slug: string } }) {
  return (
    <div style={{ padding: "140px 40px 80px" }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "-0.02em" }}>
        {params.slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
      </h1>
      <p style={{ color: "var(--muted)", marginTop: "16px", fontSize: "0.9rem" }}>
        Case study coming soon. Connect Storyblok to populate this page.
      </p>
    </div>
  );
}
