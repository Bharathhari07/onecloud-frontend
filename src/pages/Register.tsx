import { Link } from "react-router-dom";
import EmployeeRegistrationForm from "../components/employee/EmployeeRegistrationForm";

export default function Register() {
  return (
    <main
      className="min-h-screen"
      style={{
        padding: "50px 0 60px",
        background:
          "radial-gradient(circle at 15% 0%, rgba(26,86,219,0.08), transparent 40%), radial-gradient(circle at 100% 10%, rgba(13,148,136,0.08), transparent 35%), #f4f6f9",
      }}
    >
      <div className="w-[92%] max-w-[920px] mx-auto">

        <div className="flex justify-center mb-5">
          <img src="/images/logos/logo.svg" alt="Atlas HR logo" className="h-8" />
        </div>

        <div className="flex justify-between flex-wrap gap-2.5 mb-[18px]">
          <Link to="/" className="text-atlas-blue font-semibold hover:underline" style={{ fontSize: "13.5px" }}>
            ← Back to Home
          </Link>
          <Link to="/login" className="text-atlas-blue font-semibold hover:underline" style={{ fontSize: "13.5px" }}>
            Already registered? Login
          </Link>
        </div>

        <EmployeeRegistrationForm />

      </div>
    </main>
  );
}