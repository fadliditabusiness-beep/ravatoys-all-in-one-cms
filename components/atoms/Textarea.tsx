import type { ChangeEvent } from "react";

type TextareaProps = {
  placeholder?: string;
  className?: string;
  id?: string;
  name?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  rows?: number;
};

export default function Textarea({
  placeholder,
  className = "",
  id,
  name,
  value,
  onChange,
  required,
  rows = 3,
}: TextareaProps) {
  return (
    <textarea
      id={id}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      rows={rows}
      className={`focus-ring w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:bg-white transition-all outline-none ${className}`}
    />
  );
}
