export default function HeroSection() {
  return (
    <section
      id="home"
      className="pt-[70px] pb-[90px]"
      style={{ background: "linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%)" }}
    >
      <style>{`
        @media (max-width: 960px) {
          .hero-inner { flex-direction: column; }
          .hero-graphic { width: 100%; min-height: 220px; }
        }
        @media (max-width: 720px) {
          .hero-buttons { flex-direction: column; }
          .hero-stats { flex-wrap: wrap; gap: 20px; }
        }
      `}</style>
      <div className="hero-inner w-[90%] max-w-[1180px] mx-auto flex items-center gap-[50px]">
        <div style={{ flex: "1 1 55%" }}>
          <p className="text-atlas-blue font-bold text-[13px] tracking-wide mb-3.5">
            ONE PLATFORM. EVERY DEPARTMENT.
          </p>
          <h1 className="text-atlas-navy leading-[1.25] mb-[18px]" style={{ fontSize: "42px" }}>
            Run your whole business from a single cloud platform
          </h1>
          <p className="text-atlas-grey-text max-w-[520px] mb-[30px]" style={{ fontSize: "16.5px" }}>
            HRMS, CRM, ERP, Finance and Analytics — built on one login,
            one database and one support team, so your business teams
            stop juggling ten different tools.
          </p>

          <div className="hero-buttons flex gap-3.5 mb-10">
            <a
              href="/register"
              className="bg-atlas-blue text-white font-semibold rounded hover:bg-atlas-blue-dark transition-colors"
              style={{ padding: "13px 28px", fontSize: "16px" }}
            >
              Get Started
            </a>
            <a
              href="#contact"
              className="border border-atlas-blue text-atlas-blue font-semibold rounded hover:bg-atlas-blue/5 transition-colors"
              style={{ padding: "13px 28px", fontSize: "16px" }}
            >
              Request Demo
            </a>
          </div>

          <div className="hero-stats flex gap-9">
            <div>
              <strong className="block text-atlas-navy" style={{ fontSize: "22px" }}>500+</strong>
              <span className="text-atlas-grey-text text-[13px]">Companies onboard</span>
            </div>
            <div>
              <strong className="block text-atlas-navy" style={{ fontSize: "22px" }}>99.9%</strong>
              <span className="text-atlas-grey-text text-[13px]">Uptime SLA</span>
            </div>
            <div>
              <strong className="block text-atlas-navy" style={{ fontSize: "22px" }}>24/7</strong>
              <span className="text-atlas-grey-text text-[13px]">Support desk</span>
            </div>
          </div>
        </div>

        <div className="hero-graphic relative min-h-[320px]" style={{ flex: "1 1 40%" }} aria-hidden="true">
          <div
            className="absolute w-[210px] bg-white border border-atlas-border rounded-lg font-semibold text-sm"
            style={{ top: "10px", left: "20px", padding: "14px 18px", boxShadow: "0 6px 18px rgba(20, 40, 80, 0.08)" }}
          >
            📊 Analytics synced
          </div>
          <div
            className="absolute w-[210px] bg-white border border-atlas-border rounded-lg font-semibold text-sm"
            style={{ top: "130px", left: "100px", padding: "14px 18px", boxShadow: "0 6px 18px rgba(20, 40, 80, 0.08)" }}
          >
            ✔ Payroll processed
          </div>
          <div
            className="absolute w-[210px] bg-white border border-atlas-border rounded-lg font-semibold text-sm"
            style={{ top: "250px", left: "30px", padding: "14px 18px", boxShadow: "0 6px 18px rgba(20, 40, 80, 0.08)" }}
          >
            👤 New lead added
          </div>
        </div>
      </div>
    </section>
  );
}