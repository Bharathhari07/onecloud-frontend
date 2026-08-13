import { useState } from "react";
import type { Department, EmployeeStatus, Employee } from "../../types/employee";
import { deptColors } from "../../constants/departments";
import EmployeeCard from "./EmployeeCard";
import EmployeeFilters from "./EmployeeFilters";
import "./employee-directory.css";

// same 10 sample employees used across the rest of this project, for
// consistency - stored in state since Task 4 (search + filter) reads
// and derives from this same state
const initialEmployees: Employee[] = [
  { id: "101", name: "Ananya Sharma", department: "HR", designation: "HR Manager", email: "ananya.sharma@atlashr.com", status: "Active" },
  { id: "102", name: "Rahul Mehta", department: "Development", designation: "Frontend Developer", email: "rahul.mehta@atlashr.com", status: "Active" },
  { id: "103", name: "Priya Nair", department: "Finance", designation: "Accountant", email: "priya.nair@atlashr.com", status: "Active" },
  { id: "104", name: "Vikram Singh", department: "CRM", designation: "Sales Executive", email: "vikram.singh@atlashr.com", status: "Inactive" },
  { id: "105", name: "Neha Kapoor", department: "HR", designation: "Recruiter", email: "neha.kapoor@atlashr.com", status: "Active" },
  { id: "106", name: "Arjun Reddy", department: "Development", designation: "Backend Developer", email: "arjun.reddy@atlashr.com", status: "Active" },
  { id: "107", name: "Sanya Iyer", department: "Finance", designation: "Finance Analyst", email: "sanya.iyer@atlashr.com", status: "Inactive" },
  { id: "108", name: "Karthik Rao", department: "CRM", designation: "Account Manager", email: "karthik.rao@atlashr.com", status: "Active" },
  { id: "109", name: "Divya Menon", department: "HR", designation: "HR Executive", email: "divya.menon@atlashr.com", status: "Active" },
  { id: "110", name: "Rohan Gupta", department: "Development", designation: "QA Engineer", email: "rohan.gupta@atlashr.com", status: "Active" },
];

// department options for the filter dropdown, pulled from the same
// deptColors map EmployeeCard already uses - one source of truth instead
// of a second hardcoded list
const allDepartments = Object.keys(deptColors) as Department[];

export default function EmployeeDirectory() {
  const [employees] = useState<Employee[]>(initialEmployees);

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState<Department | "All">("All");
  const [statusFilter, setStatusFilter] = useState<EmployeeStatus | "All">("All");

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchesDepartment =
      departmentFilter === "All" || employee.department === departmentFilter;
    const matchesStatus = statusFilter === "All" || employee.status === statusFilter;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleReset = () => {
    setSearchTerm("");
    setDepartmentFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="directory-page">
      <EmployeeFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        departments={allDepartments}
        onReset={handleReset}
      />

      {filteredEmployees.length === 0 ? (
        <p className="no-results">No employees found.</p>
      ) : (
        <div className="directory-grid">
          {filteredEmployees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
          ))}
        </div>
      )}
    </div>
  );
}