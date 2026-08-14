import type { CSSProperties } from "react";
import type { Department } from "../../types/employee";

export type SortValue = "default" | "name-asc" | "name-desc" | "id-asc" | "id-desc";

type EmployeeFiltersProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  departmentFilter: Department | "all";
  onDepartmentChange: (value: Department | "all") => void;
  designationFilter: string;
  onDesignationChange: (value: string) => void;
  designations: string[];
  statusFilter: "all" | "Active" | "Inactive";
  onStatusChange: (value: "all" | "Active" | "Inactive") => void;
  sortValue: SortValue;
  onSortChange: (value: SortValue) => void;
  departments: Department[];
  onReset: () => void;
};

// exact dimensions from directory.css's .controls-row - inputs/selects share
// this base style, matched with px values rather than the nearest Tailwind
// preset class (learned from the Login page pass: "close" isn't the same
// as "exact" for a pixel-parity conversion)
const controlStyle: CSSProperties = {
  padding: "10px 14px",
  fontSize: "13.5px",
  border: "1.5px solid #e2e5ea",
  borderRadius: "6px",
  fontFamily: "inherit",
  background: "#fff",
};

export default function EmployeeFilters({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  designationFilter,
  onDesignationChange,
  designations,
  statusFilter,
  onStatusChange,
  sortValue,
  onSortChange,
  departments,
  onReset,
}: EmployeeFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2.5 mb-4">
      <input
        type="text"
        placeholder="Search by name or ID..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ ...controlStyle, flex: 1, minWidth: "200px", maxWidth: "280px" }}
        className="focus:outline-none focus:border-atlas-blue focus:ring-[3px] focus:ring-atlas-blue/10"
      />

      <select
        value={departmentFilter}
        onChange={(e) => onDepartmentChange(e.target.value as Department | "all")}
        style={{ ...controlStyle, minWidth: "150px", cursor: "pointer" }}
      >
        <option value="all">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>{dept}</option>
        ))}
      </select>

      <select
        value={designationFilter}
        onChange={(e) => onDesignationChange(e.target.value)}
        style={{ ...controlStyle, minWidth: "150px", cursor: "pointer" }}
      >
        <option value="all">All Designations</option>
        {designations.map((designation) => (
          <option key={designation} value={designation}>{designation}</option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as "all" | "Active" | "Inactive")}
        style={{ ...controlStyle, minWidth: "150px", cursor: "pointer" }}
      >
        <option value="all">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <select
        value={sortValue}
        onChange={(e) => onSortChange(e.target.value as SortValue)}
        style={{ ...controlStyle, minWidth: "150px", cursor: "pointer" }}
      >
        <option value="default">Sort by...</option>
        <option value="name-asc">Name (A-Z)</option>
        <option value="name-desc">Name (Z-A)</option>
        <option value="id-asc">Employee ID (Ascending)</option>
        <option value="id-desc">Employee ID (Descending)</option>
      </select>

      <button
        type="button"
        onClick={onReset}
        style={{
          padding: "10px 18px",
          background: "transparent",
          color: "#1a56db",
          border: "1.5px solid #1a56db",
          borderRadius: "6px",
          fontSize: "13.5px",
          fontWeight: 600,
          fontFamily: "inherit",
          cursor: "pointer",
        }}
        className="hover:bg-atlas-blue hover:text-white transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
}