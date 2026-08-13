export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">ONE PLATFORM. EVERY DEPARTMENT.</p>
          <h1>Run your whole business from a single cloud platform</h1>
          <p className="hero-desc">
            HRMS, CRM, ERP, Finance and Analytics — built on one login,
            one database and one support team, so your business teams
            stop juggling ten different tools.
          </p>
          <div className="hero-buttons">
            <a href="/register" className="btn btn-solid btn-lg">Get Started</a>
            <a href="#contact" className="btn btn-outline btn-lg">Request Demo</a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <span>Companies onboard</span>
            </div>
            <div>
              <strong>99.9%</strong>
              <span>Uptime SLA</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Support desk</span>
            </div>
          </div>
        </div>

        <div className="hero-graphic" aria-hidden="true">
          <div className="hero-card card-1">📊 Analytics synced</div>
          <div className="hero-card card-2">✔ Payroll processed</div>
          <div className="hero-card card-3">👤 New lead added</div>
        </div>
      </div>
    </section>
  );
}