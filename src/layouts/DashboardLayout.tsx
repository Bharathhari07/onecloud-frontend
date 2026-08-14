import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import "../components/layout/layout.css";

const pageTitles: Record<string, string> = {
  "/employees": "Employee Directory",
  "/employees/manage": "Employee Management",
  "/attendance": "Attendance",
  "/leave": "Leave Management",
  "/profile": "My Profile",
};

// figures out the header title from the current URL instead of requiring
// every page to pass one in manually. /dashboard is a special case - it
// reads the real logged-in name Login.tsx saved to sessionStorage
function getTitle(pathname: string): string {
  if (pathname === "/dashboard") {
    const loggedInUser = sessionStorage.getItem("loggedInUser");
    return `Welcome, ${loggedInUser ?? "Admin User"}`;
  }
  if (pageTitles[pathname]) {
    return pageTitles[pathname];
  }
  if (pathname.startsWith("/employees/")) {
    return "Employee Details";
  }
  return "Atlas HR";
}

// wraps every dashboard page in the shared Sidebar/Header/Footer shell.
// <Outlet /> renders whichever nested route matched - this replaces the
// "children" prop from Task 7, now that real nested routing exists
export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="dashboard-shell">
      <Sidebar collapsed={sidebarCollapsed} />

      <div className="dashboard-main">
        <Header
          title={getTitle(location.pathname)}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />
        <main className="dashboard-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}