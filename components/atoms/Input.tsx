import type { ChangeEvent } from "react";

type InputProps = {
  type?: string;
  placeholder?: string;
  className?: string;
  id?: string;
  name?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
};

export default function Input({
  type = "text",
  placeholder,
  className = "",
  id,
  name,
  value,
  onChange,
  required,
}: InputProps) {
  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`focus-ring w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:bg-white transition-all outline-none ${className}`}
    />
  );
}
