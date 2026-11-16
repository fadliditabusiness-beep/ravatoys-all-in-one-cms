import type { ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  className?: string;
};

export default function Label({ children, className = "" }: LabelProps) {
  return (
    <label className={`block text-sm font-semibold text-on-surface-variant mb-1 ${className}`}>
      {children}
    </label>
  );
}
