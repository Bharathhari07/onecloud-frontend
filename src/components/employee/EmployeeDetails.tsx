import type { Employee, EmployeeStatus } from "../../types/employee";
import { deptColors } from "../../constants/departments";

// colour per status, used for the status badge below
const statusColors: Record<EmployeeStatus, { color: string; bg: string }> = {
  Active: { color: "#10b981", bg: "#eafbf3" },
  Inactive: { color: "#9aa3af", bg: "#f1f3f6" },
};

type EmployeeDetailsProps = {
  employee: Employee;
};

export default function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const dept = deptColors[employee.department];
  const status = statusColors[employee.status];

  return (
    <>
      <p className="employee-id">Employee ID: {employee.id}</p>
      <p className="employee-role">{employee.designation}</p>
      <p className="employee-email">{employee.email}</p>

      <span
        className="dept-tag"
        style={{ background: dept.bg, color: dept.color }}
      >
        {employee.department}
      </span>

      <span
        className="status-badge"
        style={{ background: status.bg, color: status.color }}
      >
        {employee.status}
      </span>
    </>
  );
}