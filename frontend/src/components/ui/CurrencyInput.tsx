"use client";

import React, { forwardRef, useEffect, useState } from "react";
import { TextInput } from "./TextInput";

interface CurrencyInputProps extends Omit<React.ComponentProps<typeof TextInput>, "onChange" | "value"> {
  value?: number | string;
  onChange?: (value: number) => void;
  currencySymbol?: string;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, currencySymbol = "Rp", ...props }, ref) => {
    const [displayValue, setDisplayValue] = useState("");

    const formatCurrency = (val: string | number) => {
      if (!val) return "";
      const numericString = val.toString().replace(/\D/g, "");
      if (!numericString) return "";
      return new Intl.NumberFormat("id-ID").format(Number(numericString));
    };

    // Sync external value changes
    useEffect(() => {
      if (value !== undefined) {
        setDisplayValue(formatCurrency(value));
      }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;
      const numericString = rawValue.replace(/\D/g, "");

      const formatted = formatCurrency(numericString);
      setDisplayValue(formatted);

      if (onChange) {
        onChange(numericString ? Number(numericString) : 0);
      }
    };

    return (
      <TextInput
        ref={ref}
        type="text"
        value={displayValue}
        onChange={handleChange}
        icon={<span className="font-bold text-slate-500 text-sm ml-1">{currencySymbol}</span>}
        {...props}
      />
    );
  }
);

CurrencyInput.displayName = "CurrencyInput";
