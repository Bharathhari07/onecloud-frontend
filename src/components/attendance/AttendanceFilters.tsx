import type { Department } from "../../types/employee";
import type { AttendanceStatus } from "../../types/attendance";

type StatusFilterValue = AttendanceStatus | "all" | "not-marked";

type AttendanceFiltersProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  departmentFilter: Department | "all";
  onDepartmentChange: (value: Department | "all") => void;
  statusFilter: StatusFilterValue;
  onStatusChange: (value: StatusFilterValue) => void;
  departments: Department[];
};

export default function AttendanceFilters({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  departments,
}: AttendanceFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2.5 mb-5">
      <input
        type="text"
        placeholder="Search by name or ID..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1 min-w-[200px] max-w-[280px] px-3.5 py-2.5 text-[13.5px] border border-atlas-border rounded-md focus:outline-none focus:border-atlas-blue focus:ring-4 focus:ring-atlas-blue/10"
      />

      <select
        value={departmentFilter}
        onChange={(e) => onDepartmentChange(e.target.value as Department | "all")}
        className="min-w-[160px] px-3.5 py-2.5 text-[13.5px] border border-atlas-border rounded-md bg-white cursor-pointer focus:outline-none focus:border-atlas-blue"
      >
        <option value="all">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>{dept}</option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as StatusFilterValue)}
        className="min-w-[160px] px-3.5 py-2.5 text-[13.5px] border border-atlas-border rounded-md bg-white cursor-pointer focus:outline-none focus:border-atlas-blue"
      >
        <option value="all">All Status</option>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
        <option value="Half Day">Half Day</option>
        <option value="WFH">WFH</option>
        <option value="not-marked">Not Marked</option>
      </select>
    </div>
  );
}