import type { Employee, EmployeeStatus } from "../../types/employee";
import { getDeptColor } from "../../constants/departments";
import { getInitials } from "../../utils/formatUtils";
import Modal from "../common/Modal";
import Badge from "../common/Badge";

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

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="uppercase tracking-wide text-atlas-grey-text" style={{ fontSize: "12px", marginBottom: "4px" }}>
        {label}
      </span>
      <span className="text-gray-800 font-medium break-words" style={{ fontSize: "14.5px" }}>
        {value}
      </span>
    </div>
  );
}

export default function EmployeeProfile({ employee, onClose }: EmployeeProfileProps) {
  const dept = getDeptColor(employee.department);
  const status = statusColors[employee.status];

  return (
    <Modal onClose={onClose}>
      <div className="flex items-center gap-4 pb-5 mb-6 border-b border-atlas-border">
        <div
          className="flex items-center justify-center rounded-full font-bold flex-shrink-0"
          style={{ width: "68px", height: "68px", fontSize: "22px", background: dept.bg, color: dept.color }}
        >
          {getInitials(employee.name)}
        </div>
        <div>
          <h2 className="text-atlas-navy" style={{ fontSize: "19px", marginBottom: "4px" }}>
            {employee.name}
          </h2>
          <p className="text-atlas-grey-text" style={{ fontSize: "13.5px", marginBottom: "8px" }}>
            {employee.designation || "Not set"}
          </p>
          <Badge color={dept.color} bg={dept.bg}>{employee.department || "Not set"}</Badge>
          <Badge color={status.color} bg={status.bg}>{employee.status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <DetailItem label="Employee ID" value={employee.id} />
        <DetailItem label="Department" value={employee.department || "Not set"} />
        <DetailItem label="Designation" value={employee.designation || "Not set"} />
        <DetailItem label="Email" value={employee.email} />
        <DetailItem label="Phone" value={employee.phone || "Not provided"} />
        <DetailItem label="Joining Date" value={formatJoiningDate(employee.joiningDate)} />
        <DetailItem label="Status" value={employee.status} />
      </div>
    </Modal>
  );
}