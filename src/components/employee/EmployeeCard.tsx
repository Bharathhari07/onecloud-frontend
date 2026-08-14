import type { Employee } from "../../types/employee";
import { getDeptColor } from "../../constants/departments";
import { getInitials } from "../../utils/formatUtils";
import EmployeeDetails from "./EmployeeDetails";

type EmployeeCardProps = {
  employee: Employee;
  onSelect: (employee: Employee) => void;
};

export default function EmployeeCard({ employee, onSelect }: EmployeeCardProps) {
  const dept = getDeptColor(employee.department);

  return (
    <div
      className="bg-white border border-atlas-border rounded-[10px] text-center cursor-pointer transition-all hover:shadow-[0_10px_22px_rgba(11,42,74,0.1)] hover:-translate-y-0.5"
      style={{ padding: "22px 18px", borderTop: `4px solid ${dept.color}` }}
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
        className="flex items-center justify-center rounded-full font-bold mx-auto"
        style={{ width: "60px", height: "60px", fontSize: "18px", marginBottom: "12px", background: dept.bg, color: dept.color }}
      >
        {getInitials(employee.name)}
      </div>

      <h3 className="text-atlas-navy" style={{ fontSize: "15px", marginBottom: "2px" }}>
        {employee.name}
      </h3>

      <EmployeeDetails employee={employee} />
    </div>
  );
}