import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Payroll from "../pages/Payroll";
import Crm from "../pages/Crm";
import Finance from "../pages/Finance";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Employees from "../pages/employee/Employees";
import ManageEmployees from "../pages/employee/ManageEmployees";
import EmployeeDetails from "../pages/employee/EmployeeDetails";
import Attendance from "../pages/attendance/Attendance";
import LeaveManagement from "../pages/leave/LeaveManagement";

export default function AppRoutes() {
  return (
    <Routes>
      {/* public pages - no sidebar */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* dashboard pages - wrapped in the shared Sidebar/Header/Footer shell,
          AND now gated behind ProtectedRoute - visiting any of these without
          logging in first redirects to /login */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/manage" element={<ManageEmployees />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/leave" element={<LeaveManagement />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/crm" element={<Crm />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}