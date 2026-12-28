import type { ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  className?: string;
  htmlFor?: string;
};

export default function Label({
  children,
  className = "",
  htmlFor,
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-sm font-semibold text-on-surface-variant mb-1 ${className}`}
    >
      {children}
    </label>
  );
}
