/* eslint-disable @typescript-eslint/no-explicit-any */

import { cn } from "@/lib/utils";
import { useId, useState } from "react";
import { type UseFormRegister } from "react-hook-form";

interface InputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  maxLength?: number;
  register?: UseFormRegister<any>;
  error?: string;
  success?: boolean;
  labelClassName?: string;
}

export default function TextArea({
  label,
  className,
  disabled,
  onChange,
  maxLength,
  register,
  name,
  required,
  error,
  labelClassName,
  onFocus,
  id,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const [lettersCount, setLettersCount] = useState(0);
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const errorId = `${inputId}-error`;

  const registration =
    (register &&
      register((name as string) || (label as string), {
        required,
        onChange: (e) => {
          if (maxLength) {
            const length = e.target.value.length;
            if (length >= maxLength) {
              e.target.value = e.target.value.slice(0, maxLength);
              setLettersCount(maxLength);
            } else {
              setLettersCount(length);
            }
          }

          if (onChange) onChange(e);
        },
      })) ||
    {};

  const handleFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    e.target.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div
      className={cn("w-full flex flex-col items-start justify-start gap-1", {
        "opacity-50 pointer-events-none": disabled,
      })}
    >
      {label && (
        <label
          htmlFor={inputId}
          className={cn("text-xs capitalize", labelClassName)}
        >
          {label}
          {required && (
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        className={cn(
          "w-full flex items-center justify-between border border-neutral-300 rounded-md focus-within:ring-2 focus-within:ring-pri/40 focus-within:border-pri",
          {
            "border-destructive/60": error,
          },
          className,
        )}
      >
        <textarea
          id={inputId}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            cn(error ? errorId : undefined, ariaDescribedBy) || undefined
          }
          onFocus={(e) => {
            handleFocus(e);
            if (onFocus) onFocus(e);
          }}
          className="w-full text-xs outline-none p-2.5 resize-none focus-visible:outline-none"
          disabled={disabled}
          rows={6}
          required={required}
          {...registration}
          {...props}
        ></textarea>

        {maxLength && (
          <div
            className="absolute top-1 right-1 font-sora text-xs font-semibold text-sub-text"
            aria-live="polite"
          >
            {lettersCount}/{maxLength}
          </div>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-destructive text-xs font-sora">
          {error}
        </p>
      )}
    </div>
  );
}
