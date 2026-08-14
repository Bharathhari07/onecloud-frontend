import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

// same hardcoded credentials as the old login.js - there's no backend in
// this project, this is a simulated login only
const validUser = {
  id: "admin",
  password: "admin123",
  name: "Admin User",
};

export default function Login() {
  const navigate = useNavigate();
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const savedId = localStorage.getItem("rememberedEmpId");
    if (savedId) {
      setEmpId(savedId);
      setRememberMe(true);
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enteredId = empId.trim();
    const enteredPassword = password.trim();

    if (enteredId === validUser.id && enteredPassword === validUser.password) {
      if (rememberMe) {
        localStorage.setItem("rememberedEmpId", enteredId);
      } else {
        localStorage.removeItem("rememberedEmpId");
      }
      sessionStorage.setItem("loggedInUser", validUser.name);
      navigate("/dashboard");
    } else {
      setShowError(true);
    }
  }

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center p-5"
      style={{ background: "linear-gradient(135deg, #0b2a4a 0%, #16305a 45%, #1a56db 100%)" }}
    >
      {/* .login-back: max-width 400px, margin-bottom 14px */}
      <div className="w-full" style={{ maxWidth: "400px", marginBottom: "14px" }}>
        <a href="/" className="text-[13.5px] font-semibold text-[#cbd9f5] hover:text-white hover:underline">
          &larr; Back to Home
        </a>
      </div>

      {/* .login-card: max-width 400px, border-radius 12px, padding 40px 36px 32px */}
      <div
        className="w-full bg-white"
        style={{
          maxWidth: "400px",
          borderRadius: "12px",
          padding: "40px 36px 32px",
          boxShadow: "0 25px 60px rgba(5, 15, 35, 0.35)",
        }}
      >
        {/* .login-logo: margin-bottom 22px, img height 36px */}
        <div className="flex justify-center" style={{ marginBottom: "22px" }}>
          <img src="/images/logos/logo.svg" alt="Atlas HR logo" style={{ height: "36px" }} />
        </div>

        {/* h1: font-size 22px, margin-bottom 6px */}
        <h1
          className="text-center font-bold text-atlas-navy"
          style={{ fontSize: "22px", marginBottom: "6px" }}
        >
          Welcome back
        </h1>
        {/* .login-sub: font-size 13.5px, margin-bottom 26px */}
        <p
          className="text-center text-atlas-grey-text"
          style={{ fontSize: "13.5px", marginBottom: "26px" }}
        >
          Sign in to access your dashboard
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {/* .field: margin-bottom 18px */}
          <div className="flex flex-col" style={{ marginBottom: "18px" }}>
            <label
              htmlFor="empId"
              className="font-semibold text-[#374151]"
              style={{ fontSize: "13px", marginBottom: "6px" }}
            >
              Employee ID / Email
            </label>
            {/* .field input: padding 11px 13px, font-size 14.5px, border 1.5px, radius 6px */}
            <input
              type="text"
              id="empId"
              placeholder="Enter your employee ID or email"
              autoComplete="username"
              value={empId}
              onChange={(e) => { setEmpId(e.target.value); setShowError(false); }}
              className="focus:outline-none focus:border-atlas-blue focus:ring-[3px] focus:ring-atlas-blue/10"
              style={{
                padding: "11px 13px",
                fontSize: "14.5px",
                border: "1.5px solid #dde2ea",
                borderRadius: "6px",
                fontFamily: "inherit",
              }}
            />
          </div>

          <div className="flex flex-col" style={{ marginBottom: "18px" }}>
            <label
              htmlFor="password"
              className="font-semibold text-[#374151]"
              style={{ fontSize: "13px", marginBottom: "6px" }}
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setShowError(false); }}
              className="focus:outline-none focus:border-atlas-blue focus:ring-[3px] focus:ring-atlas-blue/10"
              style={{
                padding: "11px 13px",
                fontSize: "14.5px",
                border: "1.5px solid #dde2ea",
                borderRadius: "6px",
                fontFamily: "inherit",
              }}
            />
          </div>

          {/* .field-row: margin-bottom 18px, font-size 13px */}
          <div
            className="flex items-center justify-between"
            style={{ marginBottom: "18px", fontSize: "13px" }}
          >
            <label className="flex items-center gap-1.5 text-[#4b5563] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-atlas-blue cursor-pointer"
              />
              Remember me
            </label>
            <a href="#" className="text-atlas-blue font-semibold hover:underline">
              Forgot password?
            </a>
          </div>

          {/* .error-msg: font-size 13px, padding 10px 12px, radius 6px, margin-bottom 16px */}
          {showError && (
            <p
              className="text-atlas-danger"
              style={{
                background: "#fdeceb",
                fontSize: "13px",
                padding: "10px 12px",
                borderRadius: "6px",
                marginBottom: "16px",
              }}
            >
              Invalid Employee ID or Password. Please try again.
            </p>
          )}

          {/* .btn-login: width 100%, padding 12px, radius 6px, font-size 15px, font-weight 600 */}
          <button
            type="submit"
            className="w-full text-white cursor-pointer hover:bg-atlas-blue-dark transition-colors"
            style={{
              padding: "12px",
              background: "#1a56db",
              border: "none",
              borderRadius: "6px",
              fontSize: "15px",
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}