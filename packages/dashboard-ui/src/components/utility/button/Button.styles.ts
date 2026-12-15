
import type { ButtonSize, ButtonVariant } from "./Button.types";

export const buttonBaseStyles =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export const buttonSizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 py-1.5 text-xs",
  md: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-12 px-5 py-3 text-base",
};

export const buttonVariants: Record<
  ButtonVariant,
  { solid: string; outline: string }
> = {
  primary: {
    solid:
      "border border-primary bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary",
    outline:
      "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary",
  },

  secondary: {
    solid:
      "border border-secondary bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring",
    outline:
      "border border-secondary bg-transparent text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground focus-visible:ring-ring",
  },

  success: {
    solid:
      "border border-green-600 bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-500 dark:border-green-500 dark:bg-green-700",
    outline:
      "border border-green-600 bg-transparent text-green-700 hover:bg-green-600 hover:text-white focus-visible:ring-green-500 dark:text-green-400",
  },

  danger: {
    solid:
      "border border-destructive bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive",
    outline:
      "border border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-white focus-visible:ring-destructive",
  },

  warning: {
    solid:
      "border border-yellow-500 bg-yellow-500 text-black hover:bg-yellow-600 focus-visible:ring-yellow-500",
    outline:
      "border border-yellow-500 bg-transparent text-yellow-700 hover:bg-yellow-500 hover:text-black focus-visible:ring-yellow-500 dark:text-yellow-400",
  },

  info: {
    solid:
      "border border-blue-600 bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500",
    outline:
      "border border-blue-600 bg-transparent text-blue-600 hover:bg-blue-600 hover:text-white focus-visible:ring-blue-500 dark:text-blue-400",
  },

  dark: {
    solid:
      "border border-gray-900 bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-700 dark:border-gray-600 dark:bg-gray-700",
    outline:
      "border border-gray-800 bg-transparent text-gray-900 hover:bg-gray-900 hover:text-white focus-visible:ring-gray-700 dark:border-gray-400 dark:text-gray-200",
  },

  light: {
    solid:
      "border border-gray-200 bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100",
    outline:
      "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-300 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800",
  },

  link: {
    solid:
      "border border-transparent bg-transparent text-primary hover:underline focus-visible:ring-0 focus-visible:ring-offset-0",
    outline:
      "border border-transparent bg-transparent text-primary hover:underline focus-visible:ring-0 focus-visible:ring-offset-0",
  },
};
