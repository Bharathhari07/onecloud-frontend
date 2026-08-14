import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  color: string;
  bg: string;
};

// color/bg come in as hex values (from constants/departments.ts's deptColors,
// or a status color map) rather than Tailwind classes, because these are
// per-employee data, not fixed design choices - Tailwind's utility classes
// can't be generated for values that only exist at runtime
export default function Badge({ children, color, bg }: BadgeProps) {
  return (
    <span
      className="inline-block rounded-full px-2.5 py-1 text-xs font-semibold mx-0.5"
      style={{ color, background: bg }}
    >
      {children}
    </span>
  );
}