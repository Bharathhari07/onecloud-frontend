export default function AboutSection() {
  return (
    <section id="about" style={{ padding: "90px 0" }}>
      <style>{`
        @media (max-width: 720px) {
          .about-inner { flex-direction: column; }
        }
      `}</style>
      <div className="about-inner w-[90%] max-w-[1180px] mx-auto flex gap-[50px] items-start">
        <div className="text-atlas-grey-text" style={{ flex: "1 1 55%" }}>
          <h2 className="text-atlas-navy mb-4" style={{ fontSize: "26px" }}>About Atlas HR</h2>
          <p>
            We started building this platform after watching too many businesses
            run HR on one tool, sales on another, and finance on a third —
            none of it talking to each other. Atlas HR puts all
            three, plus operations and analytics, under one roof.
          </p>
        </div>
        <div
          id="contact"
          className="rounded-[10px] p-8 bg-blue-50"
          style={{ flex: "1 1 40%", background: "#e8f0fe" }}
        >
          <h3 className="text-atlas-navy mb-2">Talk to our team</h3>
          <p className="text-atlas-grey-text mb-5" style={{ fontSize: "14.5px" }}>
            Have questions before you sign up? We reply within one business day.
          </p>
          <a
            href="mailto:hello@atlashr.com"
            className="inline-block bg-atlas-blue text-white font-semibold rounded hover:bg-atlas-blue-dark transition-colors"
            style={{ padding: "10px 22px", fontSize: "15px" }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}