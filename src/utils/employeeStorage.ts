import type { Employee } from "../types/employee";
import { defaultEmployees } from "../constants/employees";

const EMPLOYEES_STORAGE_KEY = "atlasHR_employees";

// reads the current employee list - whatever's saved from previous edits,
// or the starter list the very first time
export function loadEmployees(): Employee[] {
  const saved = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
  return saved ? JSON.parse(saved) : defaultEmployees;
}

// saves the given list back to localStorage
export function saveEmployees(employees: Employee[]): void {
  localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(employees));
}