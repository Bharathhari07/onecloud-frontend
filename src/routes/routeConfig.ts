// central place for every route path in the app - so a path never has to
// be typed out as a raw string in more than one place
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  EMPLOYEES: "/employees",
  EMPLOYEES_MANAGE: "/employees/manage",
  EMPLOYEE_DETAILS: "/employees/:id",
  employeeDetails: (id: string) => `/employees/${id}`,
  ATTENDANCE: "/attendance",
  LEAVE: "/leave",
  PROFILE: "/profile",
} as const;