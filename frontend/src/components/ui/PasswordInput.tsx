"use client";

import React, { useState, forwardRef } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { TextInput } from "./TextInput";

// We extract 'type' and 'rightElement' because we manage them internally
type PasswordInputProps = Omit<React.ComponentProps<typeof TextInput>, "type" | "rightElement">;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (props, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <TextInput
        ref={ref}
        type={showPassword ? "text" : "password"}
        icon={props.icon || <Lock className="w-5 h-5" />}
        rightElement={
          <button
            type="button"
            onClick={togglePassword}
            className="p-1 text-slate-400 hover:text-slate-600 transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        }
        {...props}
      />
    );
  }
);

PasswordInput.displayName = "PasswordInput";
