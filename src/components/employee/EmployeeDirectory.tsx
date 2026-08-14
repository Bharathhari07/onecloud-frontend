import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Department, EmployeeStatus, Employee } from "../../types/employee";
import { deptColors } from "../../constants/departments";
import { loadEmployees } from "../../utils/employeeStorage";
import EmployeeCard from "./EmployeeCard";
import EmployeeFilters, { type SortValue } from "./EmployeeFilters";
import EmptyState from "../common/EmptyState";

const allDepartments = Object.keys(deptColors) as Department[];

export default function EmployeeDirectory() {
  const [employees] = useState<Employee[]>(loadEmployees);
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<Department | "all">("all");
  const [designationFilter, setDesignationFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | "all">("all");
  const [sortValue, setSortValue] = useState<SortValue>("default");

  // every distinct designation actually present in the data, alphabetical -
  // built dynamically so it never falls out of sync with the real list,
  // matching the old directory.js's populateDesignationFilter()
  const designations = Array.from(new Set(employees.map((e) => e.designation))).sort();

  let filteredEmployees = employees.filter((employee) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      employee.name.toLowerCase().includes(query) || employee.id.includes(query);

    const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter;
    const matchesDesignation = designationFilter === "all" || employee.designation === designationFilter;
    const matchesStatus = statusFilter === "all" || employee.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesDesignation && matchesStatus;
  });

  // sort a COPY of the filtered list - never mutate the filtered array in place
  if (sortValue === "name-asc") {
    filteredEmployees = [...filteredEmployees].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === "name-desc") {
    filteredEmployees = [...filteredEmployees].sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortValue === "id-asc") {
    filteredEmployees = [...filteredEmployees].sort((a, b) => Number(a.id) - Number(b.id));
  } else if (sortValue === "id-desc") {
    filteredEmployees = [...filteredEmployees].sort((a, b) => Number(b.id) - Number(a.id));
  }

  const handleReset = () => {
    setSearchTerm("");
    setDepartmentFilter("all");
    setDesignationFilter("all");
    setStatusFilter("all");
    setSortValue("default");
  };

  return (
    <div>
      <style>{`
        @media (max-width: 1100px) {
          .directory-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 820px) {
          .directory-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .directory-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <EmployeeFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        designationFilter={designationFilter}
        onDesignationChange={setDesignationFilter}
        designations={designations}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        sortValue={sortValue}
        onSortChange={setSortValue}
        departments={allDepartments}
        onReset={handleReset}
      />

      {/* result count - matches directory.js's "N employee(s) found" text exactly */}
      <p style={{ fontSize: "13px", color: "#5b6472", marginBottom: "18px" }}>
        {filteredEmployees.length === 0
          ? ""
          : `${filteredEmployees.length} ${filteredEmployees.length === 1 ? "employee" : "employees"} found`}
      </p>

      {filteredEmployees.length === 0 ? (
        <EmptyState message="No employees found." />
      ) : (
        <div className="directory-grid grid gap-[18px]" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onSelect={(emp) => navigate(`/employees/${emp.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}