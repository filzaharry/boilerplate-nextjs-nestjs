"use client";

import React, { forwardRef } from "react";
import { TextInput } from "./TextInput";

type DatePickerProps = React.ComponentProps<typeof TextInput>;

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  (props, ref) => {
    return (
      <TextInput
        ref={ref}
        type="date"
        {...props}
      />
    );
  }
);

DatePicker.displayName = "DatePicker";
