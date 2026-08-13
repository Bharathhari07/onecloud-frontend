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