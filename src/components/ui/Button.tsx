"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-xl font-medium",
    "transition-all duration-200",
    "whitespace-nowrap",
    "select-none",
    "outline-none",
    "focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",

        secondary:
          "bg-slate-100 text-slate-900 hover:bg-slate-200",

        outline:
          "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",

        ghost:
          "bg-transparent text-slate-900 hover:bg-slate-100",

        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm",

        success:
          "bg-green-600 text-white hover:bg-green-700 shadow-sm",

        link:
          "bg-transparent text-blue-600 underline-offset-4 hover:underline p-0 h-auto",
      },

      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10 p-0",
      },

      fullWidth: {
        true: "w-full",
        false: "",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        className="opacity-25"
      />

      <path
        fill="currentColor"
        className="opacity-75"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

const Button = React.memo(
  React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
      {
        className,
        variant,
        size,
        fullWidth,
        asChild = false,
        loading = false,
        disabled,
        leftIcon,
        rightIcon,
        children,
        type = "button",
        ...props
      },
      ref
    ) => {
      const Comp = asChild ? Slot : "button";

      const isDisabled = disabled || loading;

      return (
        <Comp
          ref={ref}
          type={!asChild ? type : undefined}
          disabled={!asChild ? isDisabled : undefined}
          aria-disabled={isDisabled}
          aria-busy={loading}
          className={cn(
            buttonVariants({
              variant,
              size,
              fullWidth,
            }),
            className
          )}
          {...props}
        >
          {loading ? (
            <Spinner />
          ) : (
            leftIcon && (
              <span
                className="flex items-center"
                aria-hidden="true"
              >
                {leftIcon}
              </span>
            )
          )}

          {children}

          {!loading && rightIcon && (
            <span
              className="flex items-center"
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </Comp>
      );
    }
  )
);

Button.displayName = "Button";

export { Button };
export default Button;

