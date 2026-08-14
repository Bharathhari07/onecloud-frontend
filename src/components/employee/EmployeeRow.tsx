import type { Employee } from "../../types/employee";

type EmployeeRowProps = {
  employee: Employee;
  onEdit: () => void;
  onDelete: () => void;
};

export default function EmployeeRow({ employee, onEdit, onDelete }: EmployeeRowProps) {
  return (
    <tr className="hover:bg-slate-50">
      <td className="border-b border-atlas-border text-gray-800" style={{ padding: "12px" }}>{employee.id}</td>
      <td className="border-b border-atlas-border text-gray-800" style={{ padding: "12px" }}>{employee.name}</td>
      <td className="border-b border-atlas-border text-gray-800" style={{ padding: "12px" }}>{employee.department}</td>
      <td className="border-b border-atlas-border text-gray-800" style={{ padding: "12px" }}>{employee.designation}</td>
      <td className="border-b border-atlas-border text-gray-800" style={{ padding: "12px" }}>{employee.email}</td>
      <td className="border-b border-atlas-border whitespace-nowrap" style={{ padding: "12px" }}>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="font-semibold cursor-pointer hover:bg-blue-50 transition-colors"
            style={{
              padding: "6px 12px",
              fontSize: "12.5px",
              borderRadius: "5px",
              border: "1px solid #c7d7f7",
              color: "#1a56db",
              background: "#fff",
              fontFamily: "inherit",
            }}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="font-semibold cursor-pointer hover:bg-red-50 transition-colors"
            style={{
              padding: "6px 12px",
              fontSize: "12.5px",
              borderRadius: "5px",
              border: "1px solid #f6cfcb",
              color: "#d92d20",
              background: "#fff",
              fontFamily: "inherit",
            }}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}