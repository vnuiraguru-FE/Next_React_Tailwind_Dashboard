import type { AlertVariant } from "./Alert.types";

export const alertVariants: Record<AlertVariant, string> = {
  default:
    "border-border bg-background text-foreground",

  success:
    "border-green-500/30 bg-green-50 text-green-800",

  warning:
    "border-yellow-500/30 bg-yellow-50 text-yellow-800",

  error:
    "border-red-500/30 bg-red-50 text-red-800",

  info:
    "border-blue-500/30 bg-blue-50 text-blue-800",
};