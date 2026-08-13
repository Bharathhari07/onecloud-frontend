import type { Department, EmployeeStatus } from "../../types/employee";
import "./employee-filters.css";

type EmployeeFiltersProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  departmentFilter: Department | "All";
  onDepartmentChange: (value: Department | "All") => void;
  statusFilter: EmployeeStatus | "All";
  onStatusChange: (value: EmployeeStatus | "All") => void;
  departments: Department[];
  onReset: () => void;
};

export default function EmployeeFilters({
  searchTerm,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  departments,
  onReset,
}: EmployeeFiltersProps) {
  return (
    <div className="filters-bar">
      <input
        type="text"
        className="filters-search"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="filters-select"
        value={departmentFilter}
        onChange={(e) => onDepartmentChange(e.target.value as Department | "All")}
      >
        <option value="All">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        className="filters-select"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as EmployeeStatus | "All")}
      >
        <option value="All">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <button type="button" className="filters-reset" onClick={onReset}>
        Reset Filters
      </button>
    </div>
  );
}