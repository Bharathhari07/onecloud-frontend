import { NavLink, useNavigate } from "react-router-dom";

// split "Employees" into its two real destinations - the old project's
// sidebar has both Employee Directory AND Employee Management as separate
// links; a single generic "Employees" link left Employee Management (the
// Task 5 CRUD page) unreachable from the sidebar
const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Employee Directory", href: "/employees", icon: "📇" },
  { label: "Employee Management", href: "/employees/manage", icon: "🧑‍💼" },
  { label: "Attendance", href: "/attendance", icon: "🕒" },
  { label: "Leave Management", href: "/leave", icon: "🗓️" },
  { label: "Payroll", href: "/payroll", icon: "💰" },
  { label: "CRM", href: "/crm", icon: "🤝" },
  { label: "Finance", href: "/finance", icon: "💳" },
  { label: "Reports", href: "/reports", icon: "📈" },
  { label: "Settings", href: "/settings", icon: "⚙️" },
];

type SidebarProps = {
  collapsed: boolean;
};

export default function Sidebar({ collapsed }: SidebarProps) {
  const navigate = useNavigate();

  function handleLogout() {
    sessionStorage.removeItem("loggedInUser");
    navigate("/login");
  }

  return (
    <aside
      className="h-full flex flex-col bg-atlas-navy text-white transition-[width] duration-200 flex-shrink-0"
      style={{ width: collapsed ? "72px" : "240px", padding: "20px 0" }}
    >
      <div
        className="flex items-center gap-2.5 mb-2.5"
        style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.12)" }}
      >
        <img src="/images/logos/logo-light.svg" alt="Atlas HR logo" />
      </div>

      <nav className="flex flex-col gap-0.5 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center gap-3 text-[14px] font-medium whitespace-nowrap overflow-hidden transition-colors ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-[#b7c6de] hover:bg-white/[0.06] hover:text-white"
              }`
            }
            style={({ isActive }) => ({
              padding: "11px 20px",
              borderLeft: isActive ? "3px solid #1a56db" : "3px solid transparent",
            })}
          >
            <span className="text-base flex-shrink-0 w-5 text-center">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mx-5 mt-2.5 mb-1 px-4 py-2.5 text-[13.5px] font-semibold text-white/80 border border-white/15 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
      >
        {!collapsed ? "Logout" : "⏻"}
      </button>
    </aside>
  );
}