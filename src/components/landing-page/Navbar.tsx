export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">

        <div className="logo">
          <img src="/images/logos/logo.svg" alt="Atlas HR logo" className="logo-img" />
        </div>

        <nav className="main-nav">
          <ul>
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#modules">Modules</a></li>
            <li><a href="#solutions">Solutions</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          {/* these will become real react-router-dom <Link> routes in a later task once routing is set up */}
          <a href="/login" className="btn btn-text">Login</a>
          <a href="/register" className="btn btn-solid">Register</a>
        </div>

      </div>
    </header>
  );
}