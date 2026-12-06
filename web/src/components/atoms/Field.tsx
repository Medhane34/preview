import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/cn";

const controlBase =
  "w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 font-sans text-[0.95rem] text-ink " +
  "placeholder:text-muted/60 transition-[border-color,background-color] duration-300 ease-editorial " +
  "hover:border-ink/25 focus:border-cobalt";

interface FieldShellProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

function describedBy(id: string, hint?: string, error?: string) {
  const ids = [error ? `${id}-error` : null, !error && hint ? `${id}-hint` : null].filter(
    Boolean,
  );
  return ids.length ? ids.join(" ") : undefined;
}

/** Label + control + hint/error. Shared shell so every field announces the same way. */
function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
}: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-3 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-muted"
      >
        <span>{label}</span>
        {optional ? (
          <span className="normal-case tracking-[0.04em] text-muted/70">optional</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="font-sans text-[0.78rem] leading-snug text-tomato">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="font-sans text-[0.78rem] leading-snug text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> &
  Omit<FieldShellProps, "children">;

export function TextField({ id, label, hint, error, optional, className, ...rest }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input
        id={id}
        className={cn(controlBase, error && "border-tomato")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...rest}
      />
    </FieldShell>
  );
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> &
  Omit<FieldShellProps, "children"> & { children: ReactNode };

export function SelectField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
  ...rest
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <div className="relative">
        <select
          id={id}
          className={cn(controlBase, "appearance-none pr-10", error && "border-tomato")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          {...rest}
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className="pointer-events-none absolute right-3.5 top-1/2 h-2 w-3 -translate-y-1/2 text-muted"
        >
          <path
            d="M1 1.5 6 6.5l5-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </FieldShell>
  );
}

type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> &
  Omit<FieldShellProps, "children">;

export function TextAreaField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  ...rest
}: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea
        id={id}
        className={cn(controlBase, "min-h-[5.25rem] resize-y", error && "border-tomato")}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        {...rest}
      />
    </FieldShell>
  );
}
