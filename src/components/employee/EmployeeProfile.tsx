import type { Employee, EmployeeStatus } from "../../types/employee";
import { deptColors } from "../../constants/departments";
import { getInitials } from "../../utils/formatUtils";
import "./employee-profile.css";

const statusColors: Record<EmployeeStatus, { color: string; bg: string }> = {
  Active: { color: "#10b981", bg: "#eafbf3" },
  Inactive: { color: "#9aa3af", bg: "#f1f3f6" },
};

// turns "2022-03-14" into "14 Mar 2022" for display - falls back to a
// placeholder if this employee doesn't have a joining date on file (e.g.
// employees added through the Task 5 CRUD form, which doesn't collect one)
function formatJoiningDate(isoDate: string | undefined): string {
  if (!isoDate) {
    return "Not provided";
  }
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

type EmployeeProfileProps = {
  employee: Employee;
  onClose: () => void;
};

export default function EmployeeProfile({ employee, onClose }: EmployeeProfileProps) {
  const dept = deptColors[employee.department];
  const status = statusColors[employee.status];

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="profile-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="profile-header">
          <div
            className="profile-avatar"
            style={{ background: dept.bg, color: dept.color }}
          >
            {getInitials(employee.name)}
          </div>
          <div>
            <h2 className="profile-name">{employee.name}</h2>
            <p className="profile-designation">{employee.designation}</p>
            <span className="dept-tag" style={{ background: dept.bg, color: dept.color }}>
              {employee.department}
            </span>
            <span className="status-badge" style={{ background: status.bg, color: status.color }}>
              {employee.status}
            </span>
          </div>
        </div>

        <div className="profile-details-grid">
          <div className="profile-detail-item">
            <span className="profile-detail-label">Employee ID</span>
            <span className="profile-detail-value">{employee.id}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Department</span>
            <span className="profile-detail-value">{employee.department}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Designation</span>
            <span className="profile-detail-value">{employee.designation}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Email</span>
            <span className="profile-detail-value">{employee.email}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Phone</span>
            <span className="profile-detail-value">{employee.phone || "Not provided"}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Joining Date</span>
            <span className="profile-detail-value">{formatJoiningDate(employee.joiningDate)}</span>
          </div>
          <div className="profile-detail-item">
            <span className="profile-detail-label">Status</span>
            <span className="profile-detail-value">{employee.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}