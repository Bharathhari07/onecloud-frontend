import type { Employee } from "../../types/employee";
import EmployeeRow from "./EmployeeRow";

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
};

export default function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
  return (
    <section className="table-card">
      <div className="table-header-row">
        <h2>Employee List</h2>
        <span className="total-badge">Total Employees: {employees.length}</span>
      </div>

      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr className="empty-row">
              <td colSpan={6}>No employees added yet.</td>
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