import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "danger" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-atlas-blue text-white hover:bg-atlas-blue-dark shadow-sm shadow-atlas-blue/20",
  outline:
    "bg-white text-gray-600 border border-atlas-border hover:bg-atlas-grey-bg",
  danger:
    "bg-white text-atlas-danger border border-red-200 hover:bg-red-50",
  ghost: "bg-transparent text-atlas-blue hover:bg-atlas-blue/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-6 py-2.5 text-sm",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`rounded-lg font-semibold cursor-pointer transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}