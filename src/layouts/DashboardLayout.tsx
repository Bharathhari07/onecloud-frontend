import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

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
// <Outlet /> renders whichever nested route matched
export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      {/* mobile sidebar overlay behavior under 820px, matching layout.css.
          "flex" here (not h-full) is the actual fix: making this wrapper a
          flex container means the <aside> inside it gets stretched by
          flexbox's own layout algorithm, which works regardless of whether
          the wrapper's height came from content, a fixed value, or (as
          here) being stretched itself by its own parent flex row. A CSS
          height:100% (h-full) needs a definite, explicitly-set ancestor
          height to resolve against - min-h-screen is a MINIMUM, not a
          fixed height, so h-full alone had nothing solid to measure
          against and silently did nothing */}
      <style>{`
        @media (max-width: 820px) {
          .sidebar-mobile { position: fixed; inset: 0 auto 0 0; z-index: 100; }
        }
      `}</style>
      <div className="sidebar-mobile flex">
        <Sidebar collapsed={sidebarCollapsed} />
      </div>

      <div className="flex-1 flex flex-col min-w-0 bg-atlas-grey-bg">
        <Header
          title={getTitle(location.pathname)}
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />
        <main className="flex-1" style={{ padding: "28px" }}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}