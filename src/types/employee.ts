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
// extended with status (Task 3) and now phone + joiningDate (Task 6) so the
// Employee Details view has real data to show. this is the type reused
// everywhere an employee needs to be displayed (directory, table, employee
// details, etc.)
//
// phone/joiningDate are optional: the Directory's sample data always
// provides them, but Task 5's CRUD form doesn't collect them yet (that
// wasn't part of that task's brief), so employees created there won't have
// them - EmployeeProfile.tsx falls back to "Not provided" for either field
export type Employee = {
  id: string;
  name: string;
  email: string;
  department: Department;
  designation: string;
  status: EmployeeStatus;
  phone?: string;
  joiningDate?: string; // ISO format, e.g. "2022-03-14"
};