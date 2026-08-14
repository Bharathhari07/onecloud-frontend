import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  required?: boolean;
};

export default function Input({ label, error, required, id, className = "", ...rest }: InputProps) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-[13.5px] font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-atlas-danger">*</span>}
      </label>
      <input
        id={id}
        className={`px-3 py-2.5 text-[14.5px] rounded-lg border bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 transition-colors
          ${error
            ? "border-atlas-danger focus:ring-red-100"
            : "border-atlas-border focus:border-atlas-blue focus:ring-atlas-blue/10"}
          ${className}`}
        {...rest}
      />
      {error && <span className="text-xs font-semibold text-atlas-danger mt-1">{error}</span>}
    </div>
  );
}