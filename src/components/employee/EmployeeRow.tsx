import type { Employee } from "../../types/employee";

type EmployeeRowProps = {
  employee: Employee;
  onEdit: () => void;
  onDelete: () => void;
};

export default function EmployeeRow({ employee, onEdit, onDelete }: EmployeeRowProps) {
  return (
    <tr>
      <td>{employee.id}</td>
      <td>{employee.name}</td>
      <td>{employee.department}</td>
      <td>{employee.designation}</td>
      <td>{employee.email}</td>
      <td className="actions-cell">
        <button type="button" className="btn-edit" onClick={onEdit}>
          Edit
        </button>
        <button type="button" className="btn-delete" onClick={onDelete}>
          Delete
        </button>
      </td>
    </tr>
  );
}