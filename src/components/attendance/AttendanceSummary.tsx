import type { AttendanceRecord, AttendanceStatus } from "../../types/attendance";

type AttendanceSummaryProps = {
  totalEmployees: number;
  records: AttendanceRecord[];
};

const cards: { status: AttendanceStatus; label: string; accent: string }[] = [
  { status: "Present", label: "Present", accent: "border-t-emerald-500" },
  { status: "Absent", label: "Absent", accent: "border-t-atlas-danger" },
  { status: "Half Day", label: "Half Day", accent: "border-t-atlas-amber" },
  { status: "WFH", label: "Work From Home", accent: "border-t-indigo-500" },
];

export default function AttendanceSummary({ totalEmployees, records }: AttendanceSummaryProps) {
  const countFor = (status: AttendanceStatus) =>
    records.filter((r) => r.status === status).length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      <div className="bg-white border border-atlas-border border-t-4 border-t-atlas-blue rounded-xl p-4 text-center">
        <span className="block text-2xl font-bold text-atlas-navy mb-1">{totalEmployees}</span>
        <span className="text-xs text-atlas-grey-text">Total Employees</span>
      </div>
      {cards.map((card) => (
        <div
          key={card.status}
          className={`bg-white border border-atlas-border border-t-4 ${card.accent} rounded-xl p-4 text-center`}
        >
          <span className="block text-2xl font-bold text-atlas-navy mb-1">{countFor(card.status)}</span>
          <span className="text-xs text-atlas-grey-text">{card.label}</span>
        </div>
      ))}
    </div>
  );
}