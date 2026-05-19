import * as Icons from "lucide-react";
import { LucideIcon } from "lucide-react";

export const getIconByName = (name: string): LucideIcon => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[name];
  return IconComponent || Icons.HelpCircle; // Default to HelpCircle if not found
};
