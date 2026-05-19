"use client";

import React, { forwardRef } from "react";
import { TextInput } from "./TextInput";

type NumberInputProps = React.ComponentProps<typeof TextInput>;

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  (props, ref) => {
    return (
      <TextInput
        ref={ref}
        type="number"
        {...props}
      />
    );
  }
);

NumberInput.displayName = "NumberInput";
