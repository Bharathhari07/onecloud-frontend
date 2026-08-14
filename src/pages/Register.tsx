import EmployeeRegistrationForm from "../components/employee/EmployeeRegistrationForm";
import "../components/employee/employee-form.css";

export default function Register() {
  return (
    <main className="page">
      <div className="container">

        <div className="page-logo">
          <img src="/images/logos/logo.svg" alt="Atlas HR logo" />
        </div>

        <div className="page-nav">
          {/* these become real react-router-dom <Link> routes once routing is set up in a later task */}
          <a href="/" className="page-nav-link">&larr; Back to Home</a>
          <a href="/login" className="page-nav-link">Already registered? Login</a>
        </div>

        <EmployeeRegistrationForm />

      </div>
    </main>
  );
}