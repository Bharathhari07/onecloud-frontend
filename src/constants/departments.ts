import type { Department } from "../types/employee";

// accent colour + light background tint per department - used for the
// employee photo placeholder and the department tag, wherever an
// employee is shown across the app
export const deptColors: Record<Department, { color: string; bg: string }> = {
  HR: { color: "#6366f1", bg: "#eef1ff" },
  CRM: { color: "#ec4899", bg: "#fff0f7" },
  Finance: { color: "#8b5cf6", bg: "#f5f0ff" },
  Development: { color: "#0ea5e9", bg: "#eaf7ff" },
};

// neutral fallback for any employee record with a blank/invalid department
// (e.g. one that slipped through before the CRUD form's validation was
// tightened) - keeps a bad record from crashing the whole page instead of
// just looking a bit grey
const fallbackDeptColor = { color: "#9aa3af", bg: "#f1f3f6" };

// safe accessor - use this instead of indexing deptColors directly anywhere
// the department comes from stored/user data rather than a known-good source
export function getDeptColor(department: string): { color: string; bg: string } {
  return deptColors[department as Department] ?? fallbackDeptColor;
}

// designation options grouped by department - keeps the Employee
// Management designation dropdown relevant to whichever department is
// currently selected, instead of one long generic list
export const designationsByDepartment: Record<Department, string[]> = {
  HR: ["HR Manager", "HR Executive", "Recruiter", "Talent Acquisition Lead", "HR Generalist"],
  CRM: ["Sales Executive", "Account Manager", "CRM Lead", "Customer Success Executive", "Business Development Executive"],
  Finance: ["Accountant", "Finance Analyst", "Finance Manager", "Payroll Specialist", "Auditor"],
  Development: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "QA Engineer", "DevOps Engineer"],
};