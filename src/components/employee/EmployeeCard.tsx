import type { Employee } from "../../types/employee";
import { deptColors } from "../../constants/departments";
import { getInitials } from "../../utils/formatUtils";
import EmployeeDetails from "./EmployeeDetails";

type EmployeeCardProps = {
  employee: Employee;
  onSelect: (employee: Employee) => void;
};

export default function EmployeeCard({ employee, onSelect }: EmployeeCardProps) {
  const dept = deptColors[employee.department];

  return (
    <div
      className="employee-card"
      style={{ borderTop: `4px solid ${dept.color}`, cursor: "pointer" }}
      onClick={() => onSelect(employee)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onSelect(employee);
        }
      }}
    >
      <div
        className="employee-photo"
        style={{ background: dept.bg, color: dept.color }}
      >
        {getInitials(employee.name)}
      </div>

      <h3 className="employee-name">{employee.name}</h3>

      <EmployeeDetails employee={employee} />
    </div>
  );
}