import { useState, type FormEvent, type ChangeEvent } from "react";
import type { RegistrationDepartment } from "../../types/employee";
import Modal from "../common/Modal";

type RegistrationFormData = {
  empId: string;
  fullName: string;
  email: string;
  mobile: string;
  department: RegistrationDepartment | "";
  designation: string;
  doj: string;
  password: string;
  confirmPassword: string;
};

const initialFormData: RegistrationFormData = {
  empId: "",
  fullName: "",
  email: "",
  mobile: "",
  department: "",
  designation: "",
  doj: "",
  password: "",
  confirmPassword: "",
};

const designationsByDepartment: Record<string, string[]> = {
  hr: ["HR Manager", "HR Executive", "Recruiter", "Talent Acquisition Lead", "HR Generalist"],
  finance: ["Accountant", "Finance Analyst", "Finance Manager", "Payroll Specialist", "Auditor"],
  engineering: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "QA Engineer", "DevOps Engineer"],
  sales: ["Sales Executive", "Account Manager", "Business Development Executive", "Sales Manager", "Inside Sales Representative"],
  support: ["Support Executive", "Customer Support Specialist", "Technical Support Engineer", "Support Team Lead", "Customer Success Associate"],
  operations: ["Operations Executive", "Operations Manager", "Logistics Coordinator", "Process Analyst", "Operations Analyst"],
};

const departmentLabels: Record<string, string> = {
  hr: "Human Resources",
  finance: "Finance",
  engineering: "Engineering",
  sales: "Sales",
  support: "Customer Support",
  operations: "Operations",
};

// exact-px field style, matched to employee-form.css's .field input/select
const fieldStyle = {
  padding: "11px 13px",
  fontSize: "14.5px",
  border: "1.5px solid #e2e5ea",
  borderRadius: "7px",
  background: "#fbfcfe",
  color: "#1f2937",
  fontFamily: "inherit",
};
const fieldFocusClasses =
  "focus:outline-none focus:border-atlas-blue focus:bg-white focus:ring-4 focus:ring-atlas-blue/10 transition-colors";

export default function EmployeeRegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
  const [passwordError, setPasswordError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "password" || name === "confirmPassword") {
      setPasswordError(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setPasswordError(true);
      return;
    }

    setShowSuccess(true);
    setFormData(initialFormData);
  }

  function handleReset() {
    setFormData(initialFormData);
    setPasswordError(false);
  }

  const availableDesignations = formData.department
    ? designationsByDepartment[formData.department]
    : [];

  return (
    <>
      <div className="bg-white rounded-[14px] overflow-hidden border border-atlas-border" style={{ boxShadow: "0 20px 45px rgba(11, 42, 74, 0.12)" }}>

        <div
          className="flex items-center gap-5 text-white"
          style={{ padding: "32px 40px", background: "linear-gradient(120deg, #0b2a4a 0%, #1a56db 100%)" }}
        >
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{ width: "54px", height: "54px", borderRadius: "12px", background: "rgba(255,255,255,0.14)", fontSize: "24px" }}
          >
            🧑‍💼
          </div>
          <div>
            <h1 style={{ fontSize: "23px", marginBottom: "4px" }}>Employee Registration</h1>
            <p style={{ fontSize: "13.5px", color: "#cbd3f0" }}>
              Fill in the details below to register a new employee. Fields marked{" "}
              <span style={{ color: "#ffd27a" }}>*</span> are required.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ padding: "34px 40px 6px" }}>

            <fieldset className="border-none" style={{ marginBottom: "30px" }}>
              <legend
                className="flex items-center font-bold text-atlas-navy border-b border-atlas-border w-full"
                style={{ fontSize: "15px", paddingBottom: "10px", marginBottom: "22px" }}
              >
                <span
                  className="inline-block rounded-full"
                  style={{ width: "9px", height: "9px", marginRight: "9px", background: "#0d9488", boxShadow: "0 0 0 4px rgba(13,148,136,0.15)" }}
                />
                Employee Details
              </legend>

              <div className="grid gap-x-7 gap-y-5" style={{ gridTemplateColumns: "1fr 1fr" }}>

                <div className="flex flex-col">
                  <label htmlFor="empId" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Employee ID <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="text" id="empId" name="empId" placeholder="e.g. EMP-2026-014"
                    value={formData.empId} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="fullName" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Full Name <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="text" id="fullName" name="fullName" placeholder="Enter full name"
                    value={formData.fullName} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="email" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Email Address <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="email" id="email" name="email" placeholder="name@company.com"
                    value={formData.email} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="mobile" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Mobile Number <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="tel" id="mobile" name="mobile" placeholder="+91 98765 43210" pattern="[0-9+ ]{10,15}"
                    value={formData.mobile} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="department" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Department <span className="text-atlas-danger">*</span>
                  </label>
                  <select
                    id="department" name="department" value={formData.department}
                    onChange={(event) => {
                      setFormData((prev) => ({
                        ...prev,
                        department: event.target.value as RegistrationDepartment,
                        designation: "",
                      }));
                    }}
                    required className={`cursor-pointer ${fieldFocusClasses}`} style={fieldStyle}
                  >
                    <option value="" disabled>Select department</option>
                    {Object.entries(departmentLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="designation" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Designation <span className="text-atlas-danger">*</span>
                  </label>
                  <select
                    id="designation" name="designation" value={formData.designation}
                    onChange={handleChange} disabled={!formData.department} required
                    className={`cursor-pointer ${fieldFocusClasses}`} style={fieldStyle}
                  >
                    <option value="" disabled>
                      {formData.department ? "Select designation" : "Select department first"}
                    </option>
                    {availableDesignations.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="doj" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Date of Joining <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="date" id="doj" name="doj" value={formData.doj} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div />

              </div>
            </fieldset>

            <fieldset className="border-none" style={{ marginBottom: "30px" }}>
              <legend
                className="flex items-center font-bold text-atlas-navy border-b border-atlas-border w-full"
                style={{ fontSize: "15px", paddingBottom: "10px", marginBottom: "22px" }}
              >
                <span
                  className="inline-block rounded-full"
                  style={{ width: "9px", height: "9px", marginRight: "9px", background: "#f59e0b", boxShadow: "0 0 0 4px rgba(245,158,11,0.15)" }}
                />
                Account Security
              </legend>

              <div className="grid gap-x-7 gap-y-5" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className="flex flex-col">
                  <label htmlFor="password" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Password <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="password" id="password" name="password" placeholder="Minimum 8 characters" minLength={8}
                    value={formData.password} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="confirmPassword" className="font-semibold text-gray-700" style={{ fontSize: "13.5px", marginBottom: "6px" }}>
                    Confirm Password <span className="text-atlas-danger">*</span>
                  </label>
                  <input
                    type="password" id="confirmPassword" name="confirmPassword" placeholder="Re-enter password" minLength={8}
                    value={formData.confirmPassword} onChange={handleChange} required
                    className={fieldFocusClasses} style={fieldStyle}
                  />
                </div>
              </div>

              {passwordError && (
                <p className="text-atlas-danger font-semibold" style={{ fontSize: "13px", marginTop: "4px" }}>
                  Passwords do not match.
                </p>
              )}
            </fieldset>

          </div>

          <div
            className="flex justify-end border-t border-atlas-border"
            style={{ gap: "12px", padding: "24px 40px 34px", background: "#fafbfd" }}
          >
            <button
              type="button" onClick={handleReset}
              className="font-semibold cursor-pointer hover:bg-atlas-grey-bg transition-colors"
              style={{ padding: "12px 28px", borderRadius: "7px", fontSize: "14.5px", border: "1.5px solid #e2e5ea", background: "transparent", color: "#4b5563", fontFamily: "inherit" }}
            >
              Reset
            </button>
            <button
              type="submit"
              className="font-semibold cursor-pointer text-white hover:-translate-y-0.5 transition-transform"
              style={{
                padding: "12px 28px", borderRadius: "7px", fontSize: "14.5px", border: "1.5px solid transparent",
                background: "linear-gradient(120deg, #1a56db 0%, #1445b0 100%)", boxShadow: "0 8px 18px rgba(26,86,219,0.28)", fontFamily: "inherit",
              }}
            >
              Register Employee
            </button>
          </div>

        </form>
      </div>

      {showSuccess && (
        <Modal onClose={() => setShowSuccess(false)} maxWidth="max-w-[380px]">
          <div className="text-center">
            <div
              className="flex items-center justify-center mx-auto font-bold"
              style={{ width: "56px", height: "56px", marginBottom: "16px", borderRadius: "50%", background: "#eafbf3", color: "#0f9d5c", fontSize: "26px" }}
            >
              ✓
            </div>
            <h2 className="text-atlas-navy" style={{ fontSize: "19px", marginBottom: "10px" }}>
              Registration Successful!
            </h2>
            <p className="text-atlas-grey-text" style={{ fontSize: "13.5px", marginBottom: "22px" }}>
              The employee has been registered. (No data is actually saved — there's no backend on this page yet.)
            </p>
            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="w-full font-semibold cursor-pointer text-white"
              style={{
                padding: "12px 28px", borderRadius: "7px", fontSize: "14.5px",
                background: "linear-gradient(120deg, #1a56db 0%, #1445b0 100%)", fontFamily: "inherit",
              }}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}