import { useState } from "react";
import DashboardCard, { type DashboardCardData } from "../components/layout/DashboardCard";

const modules: DashboardCardData[] = [
  { name: "HR Dashboard", description: "Real-time stats combining every module.", icon: "📈", link: "/dashboard", color: "#1a56db", bg: "#e8f0fe", iconBg: "#d6e4fc" },
  { name: "Employee Directory", description: "Browse, search, filter and sort the employee directory.", icon: "📇", link: "/employees", color: "#0d9488", bg: "#e6f6f4", iconBg: "#ccece8" },
  { name: "Employee Management", description: "Add, update and manage employee records.", icon: "🧑‍💼", link: "/employees/manage", color: "#6366f1", bg: "#eef1ff", iconBg: "#e0e4ff" },
  { name: "Employee Profile", description: "One employee's full profile and reports.", icon: "🪪", link: "/employees", color: "#0891b2", bg: "#e5f8fb", iconBg: "#cdf0f6" },
  { name: "Attendance", description: "Mark attendance and view daily summary statistics.", icon: "🗓️", link: "/attendance", color: "#0ea5e9", bg: "#eaf7ff", iconBg: "#dcf1ff" },
  { name: "Leave Request", description: "Submit a leave request.", icon: "🌴", link: "/leave", color: "#10b981", bg: "#eafbf3", iconBg: "#d9f7e9" },
  { name: "Leave Approval", description: "Review and act on leave requests.", icon: "✅", link: "/leave", color: "#f59e0b", bg: "#fff8ea", iconBg: "#ffefcf" },
  { name: "Payroll", description: "Manage salary, payslips and deductions.", icon: "💰", link: "/payroll", color: "#a855f7", bg: "#f6ecff", iconBg: "#ecd9ff" },
  { name: "CRM", description: "Track leads, deals and customer follow-ups.", icon: "🤝", link: "/crm", color: "#ec4899", bg: "#fff0f7", iconBg: "#ffe0ef" },
  { name: "Finance", description: "Invoices, expenses and financial reports.", icon: "📊", link: "/finance", color: "#8b5cf6", bg: "#f5f0ff", iconBg: "#ece0ff" },
];

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredModules = modules.filter((mod) =>
    mod.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div>
      {/* .search-row: margin-bottom 22px. .search-row input: max-width 380px,
          padding 10px 14px, font-size 14px, 1.5px border, radius 6px */}
      <div style={{ marginBottom: "22px" }}>
        <input
          type="text"
          placeholder="Search modules (e.g. payroll, leave)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full focus:outline-none focus:border-atlas-blue focus:ring-[3px] focus:ring-atlas-blue/10"
          style={{
            maxWidth: "380px",
            padding: "10px 14px",
            fontSize: "14px",
            border: "1.5px solid #e2e5ea",
            borderRadius: "6px",
            fontFamily: "inherit",
            background: "#fff",
          }}
        />
      </div>

      {filteredModules.length === 0 ? (
        <p style={{ color: "#5b6472", fontSize: "14px", padding: "20px 0" }}>
          No modules match your search.
        </p>
      ) : (
        // .card-grid: always 3 columns, drops to 2 under 960px, 1 under 720px -
        // matched to the old CSS's exact breakpoints via a scoped style tag,
        // instead of Tailwind's default sm/lg breakpoints (640px/1024px)
        // which don't line up with the original
        <>
          <style>{`
            @media (max-width: 960px) {
              .dashboard-card-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
            @media (max-width: 720px) {
              .dashboard-card-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
          <div
            className="dashboard-card-grid grid gap-5"
            style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
          >
            {filteredModules.map((mod) => (
              <DashboardCard key={mod.name} module={mod} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}