import type { Employee, EmployeeStatus } from "../../types/employee";
import { getDeptColor } from "../../constants/departments";
import Badge from "../common/Badge";

const statusColors: Record<EmployeeStatus, { color: string; bg: string }> = {
  Active: { color: "#10b981", bg: "#eafbf3" },
  Inactive: { color: "#9aa3af", bg: "#f1f3f6" },
};

type EmployeeDetailsProps = {
  employee: Employee;
};

export default function EmployeeDetails({ employee }: EmployeeDetailsProps) {
  const dept = getDeptColor(employee.department);
  const status = statusColors[employee.status];

  return (
    <>
      <p className="text-atlas-grey-text" style={{ fontSize: "12px", marginBottom: "6px" }}>
        Employee ID: {employee.id}
      </p>
      <p className="text-gray-700" style={{ fontSize: "13px", marginBottom: "4px" }}>
        {employee.designation || "Not set"}
      </p>
      <p className="text-atlas-grey-text break-all" style={{ fontSize: "12px", marginBottom: "12px" }}>
        {employee.email}
      </p>

      <Badge color={dept.color} bg={dept.bg}>{employee.department || "Not set"}</Badge>
      <Badge color={status.color} bg={status.bg}>{employee.status}</Badge>
    </>
  );
}