import type { AttendanceRecord } from "../types/attendance";

const ATTENDANCE_STORAGE_KEY = "atlasHR_attendance";

// starter sample data (only some employees marked yet, matching the old
// project's demo state) - used only the first time this page is opened,
// before anything has been saved
const defaultAttendance: AttendanceRecord[] = [
  { employeeId: "101", status: "Present", markedAt: "2026-08-13T09:00:00.000Z" },
  { employeeId: "102", status: "Present", markedAt: "2026-08-13T09:05:00.000Z" },
  { employeeId: "105", status: "Half Day", markedAt: "2026-08-13T09:10:00.000Z" },
  { employeeId: "107", status: "Absent", markedAt: "2026-08-13T09:15:00.000Z" },
  { employeeId: "110", status: "WFH", markedAt: "2026-08-13T09:20:00.000Z" },
];

export function loadAttendance(): AttendanceRecord[] {
  const saved = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
  return saved ? JSON.parse(saved) : defaultAttendance;
}

export function saveAttendance(records: AttendanceRecord[]): void {
  localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(records));
}