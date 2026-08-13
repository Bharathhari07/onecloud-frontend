export default function FooterSection() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <div className="logo">
            <img src="/images/logos/logo.svg" alt="Atlas HR logo" className="logo-img logo-img-footer" />
          </div>
          <p>One platform for HR, sales, finance and operations.</p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Modules</h4>
          <ul>
            <li><a href="#modules">HRMS</a></li>
            <li><a href="#modules">CRM</a></li>
            <li><a href="#modules">ERP</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Atlas HR. All rights reserved.</p>
      </div>
    </footer>
  );
}