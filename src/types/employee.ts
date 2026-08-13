// the broader, company-wide department list used only on the Registration
// form (matches the original registration page's 6 options)
export type RegistrationDepartment =
  | "hr"
  | "finance"
  | "engineering"
  | "sales"
  | "support"
  | "operations";

// the narrower set of departments actually used everywhere else in the app
// (Directory, Management, Attendance, Leave) - this is the "real" HRMS
// department scheme, and what the core Employee type below uses
export type Department = "HR" | "CRM" | "Finance" | "Development";

export type EmployeeStatus = "Active" | "Inactive";

// the core employee model - matches the shape specified in the task brief,
// extended with status (needed for the Directory). this is the type reused
// everywhere an employee needs to be displayed (directory, table, employee
// details, etc.) in later tasks
export type Employee = {
  id: string;
  name: string;
  email: string;
  department: Department;
  designation: string;
  status: EmployeeStatus;
};