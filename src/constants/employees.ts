import type { Employee } from "../types/employee";

// the same 10 sample employees used throughout the project - now the ONE
// place this list is defined, instead of being duplicated in
// EmployeeDirectory and EmployeeManagement separately. Now that routing
// actually links those pages together, showing different data on each
// would be a real bug, not just a cosmetic inconsistency
export const defaultEmployees: Employee[] = [
  { id: "101", name: "Ananya Sharma", department: "HR", designation: "HR Manager", email: "ananya.sharma@atlashr.com", status: "Active", phone: "+91 98765 43210", joiningDate: "2022-03-14" },
  { id: "102", name: "Rahul Mehta", department: "Development", designation: "Frontend Developer", email: "rahul.mehta@atlashr.com", status: "Active", phone: "+91 91234 56780", joiningDate: "2022-07-01" },
  { id: "103", name: "Priya Nair", department: "Finance", designation: "Accountant", email: "priya.nair@atlashr.com", status: "Active", phone: "+91 99887 66554", joiningDate: "2021-11-20" },
  { id: "104", name: "Vikram Singh", department: "CRM", designation: "Sales Executive", email: "vikram.singh@atlashr.com", status: "Inactive", phone: "+91 90909 12345", joiningDate: "2023-01-10" },
  { id: "105", name: "Neha Kapoor", department: "HR", designation: "Recruiter", email: "neha.kapoor@atlashr.com", status: "Active", phone: "+91 98123 45670", joiningDate: "2022-09-05" },
  { id: "106", name: "Arjun Reddy", department: "Development", designation: "Backend Developer", email: "arjun.reddy@atlashr.com", status: "Active", phone: "+91 97531 08642", joiningDate: "2023-04-18" },
  { id: "107", name: "Sanya Iyer", department: "Finance", designation: "Finance Analyst", email: "sanya.iyer@atlashr.com", status: "Inactive", phone: "+91 96000 11223", joiningDate: "2021-06-30" },
  { id: "108", name: "Karthik Rao", department: "CRM", designation: "Account Manager", email: "karthik.rao@atlashr.com", status: "Active", phone: "+91 95555 44332", joiningDate: "2022-12-01" },
  { id: "109", name: "Divya Menon", department: "HR", designation: "HR Executive", email: "divya.menon@atlashr.com", status: "Active", phone: "+91 94444 33221", joiningDate: "2023-02-22" },
  { id: "110", name: "Rohan Gupta", department: "Development", designation: "QA Engineer", email: "rohan.gupta@atlashr.com", status: "Active", phone: "+91 93333 22110", joiningDate: "2023-08-09" },
];