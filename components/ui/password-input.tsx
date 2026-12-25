"use client";

import { Eye, EyeOff, Lock } from "lucide-react";
import { useState } from "react";
import { Input, type InputProps } from "./input";

export function PasswordInput({
  defaultVisible = false,
  ...rest
}: Omit<InputProps, "type" | "leftIcon" | "rightSlot"> & {
  defaultVisible?: boolean;
}) {
  const [visible, setVisible] = useState(defaultVisible);
  return (
    <Input
      type={visible ? "text" : "password"}
      leftIcon={<Lock size={16} strokeWidth={1.75} aria-hidden="true" />}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          disabled={rest.disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          className="nt-focus-ring inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-muted transition-[color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-frequency)] hover:text-navy cursor-pointer"
        >
          {visible ? <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" /> : <Eye size={16} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      }
      {...rest}
    />
  );
}
