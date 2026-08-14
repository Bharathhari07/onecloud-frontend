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
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""} flex flex-col`}>
      <div className="sidebar-brand">
        <img src="/images/logos/logo-light.svg" alt="Atlas HR logo" />
      </div>

      <nav className="sidebar-nav flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-label">{item.label}</span>}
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