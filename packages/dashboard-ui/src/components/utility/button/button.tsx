
"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

import {
  buttonBaseStyles,
  buttonSizes,
  buttonVariants,
} from "./Button.styles";

import type { ButtonProps } from "./Button.types";

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    outline = false,
    size = "md",
    iconLeft,
    iconRight,
    fullWidth = false,
    disabled = false,
    loading = false,
    href,
    type = "button",
    onClick,
    className = "",
    ...rest
  } = props;

  const isDisabled = disabled || loading;

  const classes = [
    buttonBaseStyles,
    buttonSizes[size],
    buttonVariants[variant][outline ? "outline" : "solid"],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        iconLeft
      )}

      {children && (
        <span>{loading ? "Loading..." : children}</span>
      )}

      {!loading && iconRight}
    </>
  );

  // Anchor variant
  if (href) {
    const anchorProps =
      rest as AnchorHTMLAttributes<HTMLAnchorElement>;

    return (
      <a
        {...anchorProps}
        href={isDisabled ? undefined : href}
        className={classes}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : anchorProps.tabIndex}
        onClick={(event) => {
          if (isDisabled) {
            event.preventDefault();
            return;
          }

          onClick?.(event);
        }}
      >
        {content}
      </a>
    );
  }

  // Button variant
  const buttonProps =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={classes}
    >
      {content}
    </button>
  );
}
