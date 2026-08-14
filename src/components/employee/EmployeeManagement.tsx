import { useEffect, useRef, useState } from "react";
import type { Employee } from "../../types/employee";
import { loadEmployees, saveEmployees } from "../../utils/employeeStorage";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import "./employee-management.css";

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState<Employee[]>(loadEmployees);

  // null means the form is in "add a new employee" mode; a number means
  // "update the employee at this index" instead
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const formSectionRef = useRef<HTMLDivElement>(null);

  // saves the current array back to localStorage after every add, update or delete
  useEffect(() => {
    saveEmployees(employees);
  }, [employees]);

  // Create / Update - called by EmployeeForm once its own validation passes
  function handleFormSubmit(employeeData: Employee) {
    if (editingIndex === null) {
      setEmployees((prev) => [...prev, employeeData]); // Create
    } else {
      setEmployees((prev) =>
        prev.map((emp, index) => (index === editingIndex ? employeeData : emp))
      ); // Update
    }
    setEditingIndex(null);
  }

  // Edit - switches the form into "update" mode for this row and scrolls to it
  function handleEdit(index: number) {
    setEditingIndex(index);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  // Delete - asks for confirmation first, then removes the employee from the array
  function handleDelete(index: number) {
    const confirmed = window.confirm("Are you sure?");
    if (!confirmed) {
      return;
    }

    setEmployees((prev) => prev.filter((_, i) => i !== index));

    // if the row currently being edited was the one removed, cancel edit mode
    // rather than leaving the form pointed at a row that no longer exists
    if (editingIndex === index) {
      setEditingIndex(null);
    }
  }

  const editingEmployee = editingIndex !== null ? employees[editingIndex] : null;

  return (
    <div className="page-content">
      <div ref={formSectionRef}>
        <EmployeeForm
          employees={employees}
          editingIndex={editingIndex}
          editingEmployee={editingEmployee}
          onSubmit={handleFormSubmit}
        />
      </div>

      <EmployeeTable employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}