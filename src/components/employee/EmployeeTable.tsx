import type { Employee } from "../../types/employee";
import EmployeeRow from "./EmployeeRow";
import EmptyState from "../common/EmptyState";
import Badge from "../common/Badge";

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
};

export default function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
  return (
    <section className="bg-white border border-atlas-border rounded-[10px] overflow-x-auto" style={{ padding: "24px 28px" }}>
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-4">
        <h2 className="text-atlas-navy" style={{ fontSize: "16px" }}>Employee List</h2>
        <Badge color="#1a56db" bg="#e8f0fe">Total Employees: {employees.length}</Badge>
      </div>

      <table className="w-full border-collapse" style={{ fontSize: "14px" }}>
        <thead>
          <tr>
            {["ID", "Name", "Department", "Designation", "Email", "Actions"].map((h) => (
              <th
                key={h}
                className="text-left uppercase tracking-wide text-atlas-grey-text bg-atlas-grey-bg border-b border-atlas-border"
                style={{ padding: "10px 12px", fontSize: "12.5px" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={6}>
                <EmptyState message="No employees added yet." />
              </td>
            </tr>
          ) : (
            employees.map((employee, index) => (
              <EmployeeRow
                key={employee.id}
                employee={employee}
                onEdit={() => onEdit(index)}
                onDelete={() => onDelete(index)}
              />
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}