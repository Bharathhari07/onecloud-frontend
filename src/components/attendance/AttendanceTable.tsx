import { useState } from "react";
import type { Employee } from "../../types/employee";
import type { AttendanceRecord, AttendanceStatus } from "../../types/attendance";
import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

const statusColors: Record<AttendanceStatus, { color: string; bg: string }> = {
  Present: { color: "#10b981", bg: "#eafbf3" },
  Absent: { color: "#d92d20", bg: "#fdeceb" },
  "Half Day": { color: "#f59e0b", bg: "#fff8ea" },
  WFH: { color: "#6366f1", bg: "#eef1ff" },
};

const statusOptions: AttendanceStatus[] = ["Present", "Absent", "Half Day", "WFH"];

type AttendanceTableProps = {
  employees: Employee[];
  records: AttendanceRecord[];
  onMarkOrUpdate: (employeeId: string, status: AttendanceStatus) => void;
  onReset: (employeeId: string) => void;
};

export default function AttendanceTable({
  employees,
  records,
  onMarkOrUpdate,
  onReset,
}: AttendanceTableProps) {
  if (employees.length === 0) {
    return <EmptyState message="No employees match the current search or filters." />;
  }

  return (
    <section className="bg-white border border-atlas-border rounded-xl p-6 overflow-x-auto">
      <h2 className="text-base text-atlas-navy font-semibold mb-4">Mark Attendance</h2>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {["Employee ID", "Employee Name", "Department", "Attendance Status", "Action"].map((h) => (
              <th
                key={h}
                className="text-left px-3 py-2.5 bg-atlas-grey-bg text-atlas-grey-text text-[12.5px] uppercase tracking-wide border-b border-atlas-border"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const record = records.find((r) => r.employeeId === employee.id);
            return (
              <AttendanceRow
                key={employee.id}
                employee={employee}
                status={record?.status ?? null}
                onMarkOrUpdate={onMarkOrUpdate}
                onReset={onReset}
              />
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

type AttendanceRowProps = {
  employee: Employee;
  status: AttendanceStatus | null;
  onMarkOrUpdate: (employeeId: string, status: AttendanceStatus) => void;
  onReset: (employeeId: string) => void;
};

// holds the dropdown's CURRENT selection (a draft), separate from the
// employee's actually-saved status - matches the old page's behavior of
// reading the <select>'s value only when Mark/Update is clicked
function AttendanceRow({ employee, status, onMarkOrUpdate, onReset }: AttendanceRowProps) {
  const [draftStatus, setDraftStatus] = useState<AttendanceStatus | "">(status ?? "");

  function handleMarkClick() {
    if (!draftStatus) {
      alert("Please select a status before marking attendance.");
      return;
    }
    onMarkOrUpdate(employee.id, draftStatus);
  }

  return (
    <tr className="hover:bg-slate-50">
      <td className="px-3 py-3 border-b border-atlas-border">{employee.id}</td>
      <td className="px-3 py-3 border-b border-atlas-border">{employee.name}</td>
      <td className="px-3 py-3 border-b border-atlas-border">{employee.department}</td>
      <td className="px-3 py-3 border-b border-atlas-border">
        {status ? (
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
            style={{ color: statusColors[status].color, background: statusColors[status].bg }}
          >
            {status}
          </span>
        ) : (
          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full text-gray-400 bg-gray-100">
            Not Marked
          </span>
        )}
      </td>
      <td className="px-3 py-3 border-b border-atlas-border">
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={draftStatus}
            onChange={(e) => setDraftStatus(e.target.value as AttendanceStatus)}
            className="px-2.5 py-1.5 text-[13px] border border-atlas-border rounded-md bg-white cursor-pointer"
          >
            <option value="" disabled>Select status</option>
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <Button size="sm" variant="primary" onClick={handleMarkClick}>
            {status ? "Update Attendance" : "Mark Attendance"}
          </Button>

          {status && (
            <Button size="sm" variant="outline" onClick={() => onReset(employee.id)}>
              Reset
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}