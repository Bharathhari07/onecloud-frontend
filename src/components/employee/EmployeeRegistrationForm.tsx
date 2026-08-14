import { useState, type FormEvent } from "react";
import type { RegistrationDepartment } from "../../types/employee";

// local type for this form's own state - a superset of the core Employee
// type, since registration also needs a few fields (mobile, joining date,
// password) that aren't really part of an employee's display data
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

// same designation options as the original page's <optgroup> list,
// grouped by department for the dropdown below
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

export default function EmployeeRegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
  const [passwordError, setPasswordError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // one handler for every text/select input - reads the field's name
  // attribute so it knows which piece of state to update
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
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

    // no backend here - this just simulates a successful registration,
    // the same way the original static page did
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
      <div className="form-wrapper">

        <div className="form-banner">
          <div className="form-banner-icon">🧑‍💼</div>
          <div>
            <h1>Employee Registration</h1>
            <p>
              Fill in the details below to register a new employee. Fields marked{" "}
              <span className="req">*</span> are required.
            </p>
          </div>
        </div>

        <form className="reg-form" onSubmit={handleSubmit}>

            <div className="form-body">

              <fieldset>
                <legend><span className="legend-dot dot-teal"></span>Employee Details</legend>

                <div className="form-grid">

                  <div className="field">
                    <label htmlFor="empId">Employee ID <span className="req">*</span></label>
                    <input
                      type="text"
                      id="empId"
                      name="empId"
                      placeholder="e.g. EMP-2026-014"
                      value={formData.empId}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="fullName">Full Name <span className="req">*</span></label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      placeholder="Enter full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="email">Email Address <span className="req">*</span></label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="mobile">Mobile Number <span className="req">*</span></label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      placeholder="+91 98765 43210"
                      pattern="[0-9+ ]{10,15}"
                      value={formData.mobile}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="department">Department <span className="req">*</span></label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={(event) => {
                        // changing department clears whichever designation was
                        // picked before, since the old one might not belong
                        // to the newly selected department's list
                        setFormData((prev) => ({
                          ...prev,
                          department: event.target.value as RegistrationDepartment,
                          designation: "",
                        }));
                      }}
                      required
                    >
                      <option value="" disabled>Select department</option>
                      {Object.entries(departmentLabels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="designation">Designation <span className="req">*</span></label>
                    <select
                      id="designation"
                      name="designation"
                      value={formData.designation}
                      onChange={handleChange}
                      disabled={!formData.department}
                      required
                    >
                      <option value="" disabled>
                        {formData.department ? "Select designation" : "Select department first"}
                      </option>
                      {availableDesignations.map((title) => (
                        <option key={title} value={title}>{title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="doj">Date of Joining <span className="req">*</span></label>
                    <input
                      type="date"
                      id="doj"
                      name="doj"
                      value={formData.doj}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    {/* spacer to keep the grid balanced on desktop */}
                  </div>

                </div>
              </fieldset>

              <fieldset>
                <legend><span className="legend-dot dot-amber"></span>Account Security</legend>

                <div className="form-grid">

                  <div className="field">
                    <label htmlFor="password">Password <span className="req">*</span></label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="Minimum 8 characters"
                      minLength={8}
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="confirmPassword">Confirm Password <span className="req">*</span></label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      minLength={8}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                {passwordError && (
                  <p className="field-error">Passwords do not match.</p>
                )}
              </fieldset>

            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={handleReset}>
                Reset
              </button>
              <button type="submit" className="btn btn-solid">
                Register Employee
              </button>
            </div>

          </form>

        </div>

      {/* success popup - now driven by real React state instead of the old
          CSS-only :target trick, since we have JavaScript available now */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-box">
            <div className="success-icon">&#10003;</div>
            <h2>Registration Successful!</h2>
            <p>The employee has been registered. (No data is actually saved — there's no backend on this page yet.)</p>
            <button type="button" className="btn btn-solid" onClick={() => setShowSuccess(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}