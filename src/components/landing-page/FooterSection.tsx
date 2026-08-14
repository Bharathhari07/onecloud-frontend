export default function FooterSection() {
  return (
    <footer className="bg-atlas-navy" style={{ color: "#cbd6e6", padding: "60px 0 0" }}>
      <div className="w-[90%] max-w-[1180px] mx-auto flex flex-wrap justify-between gap-10 pb-10">
        <div style={{ flex: "1 1 220px" }}>
          <div className="flex items-center gap-2.5 font-bold text-lg text-white">
            <img
              src="/images/logos/logo.svg"
              alt="Atlas HR logo"
              className="h-8"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>
          <p className="text-sm mt-2.5" style={{ color: "#9db2cf" }}>
            One platform for HR, sales, finance and operations.
          </p>
        </div>

        <div style={{ flex: "1 1 220px" }}>
          <h4 className="text-white text-[15px] mb-3.5">Company</h4>
          <ul>
            <li className="mb-2.5">
              <a href="#about" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>About</a>
            </li>
            <li className="mb-2.5">
              <a href="#contact" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>Contact</a>
            </li>
            <li className="mb-2.5">
              <a href="#" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div style={{ flex: "1 1 220px" }}>
          <h4 className="text-white text-[15px] mb-3.5">Modules</h4>
          <ul>
            <li className="mb-2.5">
              <a href="#modules" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>HRMS</a>
            </li>
            <li className="mb-2.5">
              <a href="#modules" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>CRM</a>
            </li>
            <li className="mb-2.5">
              <a href="#modules" className="text-sm hover:text-white" style={{ color: "#9db2cf" }}>ERP</a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className="text-center text-[13px]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "18px 0", color: "#7f92ab" }}
      >
        <p>&copy; 2026 Atlas HR. All rights reserved.</p>
      </div>
    </footer>
  );
}