export type AttendanceStatus = "Present" | "Absent" | "Half Day" | "WFH";

// deliberately does NOT repeat name/department here - those already live on
// the Employee record. An attendance record just says "this employee had
// this status, marked at this time" and gets joined against the shared
// employee list wherever it's displayed
export type AttendanceRecord = {
  employeeId: string;
  status: AttendanceStatus;
  markedAt: string; // ISO timestamp
};