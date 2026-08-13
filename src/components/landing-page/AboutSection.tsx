export default function AboutSection() {
  return (
    <section className="about-cta" id="about">
      <div className="container about-inner">
        <div>
          <h2>About Atlas HR</h2>
          <p>
            We started building this platform after watching too many businesses
            run HR on one tool, sales on another, and finance on a third —
            none of it talking to each other. Atlas HR puts all
            three, plus operations and analytics, under one roof.
          </p>
        </div>
        <div className="contact-box" id="contact">
          <h3>Talk to our team</h3>
          <p>Have questions before you sign up? We reply within one business day.</p>
          <a href="mailto:hello@atlashr.com" className="btn btn-solid">Contact Us</a>
        </div>
      </div>
    </section>
  );
}