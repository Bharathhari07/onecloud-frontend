import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-atlas-border">
      <div className="w-[90%] max-w-[1180px] mx-auto flex items-center justify-between py-3.5">

        <div className="flex items-center gap-2.5 font-bold text-lg">
          <img src="/images/logos/logo.svg" alt="Atlas HR logo" className="h-[34px] w-auto" />
        </div>

        <nav>
          <ul className="flex gap-7">
            <li>
              <a href="#home" className="text-[15px] font-medium text-atlas-blue border-b-2 border-atlas-blue pb-1">
                Home
              </a>
            </li>
            <li>
              <a href="#modules" className="text-[15px] font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-atlas-blue hover:border-atlas-blue">
                Modules
              </a>
            </li>
            <li>
              <a href="#solutions" className="text-[15px] font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-atlas-blue hover:border-atlas-blue">
                Solutions
              </a>
            </li>
            <li>
              <a href="#about" className="text-[15px] font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-atlas-blue hover:border-atlas-blue">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="text-[15px] font-medium text-gray-700 border-b-2 border-transparent pb-1 hover:text-atlas-blue hover:border-atlas-blue">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link to="/login" className="text-atlas-navy font-semibold text-[15px] px-3 py-2.5">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-atlas-blue text-white font-semibold text-[15px] px-[22px] py-2.5 rounded hover:bg-atlas-blue-dark transition-colors"
          >
            Register
          </Link>
        </div>

      </div>
    </header>
  );
}