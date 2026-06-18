"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const cardVariants = cva(
  [
    "rounded-2xl",
    "transition-all duration-300",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-blue-500",
    "focus-visible:ring-offset-2",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-white border border-slate-200 shadow-sm",

        outline:
          "bg-white border-2 border-slate-200 shadow-none",

        elevated:
          "bg-white border border-slate-200 shadow-lg",

        ghost:
          "bg-transparent border-none shadow-none",
      },

      size: {
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },

      hoverable: {
        true: "hover:-translate-y-1 hover:shadow-lg",
        false: "",
      },

      clickable: {
        true: "cursor-pointer",
        false: "",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
      hoverable: false,
      clickable: false,
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  hoverable?: boolean;
  clickable?: boolean;
}

const Card = React.memo(
  React.forwardRef<HTMLDivElement, CardProps>(
    (
      {
        className,
        variant,
        size,
        hoverable,
        clickable,
        role,
        tabIndex,
        ...props
      },
      ref
    ) => {
      return (
        <div
          ref={ref}
          role={
            role ??
            (clickable
              ? "button"
              : undefined)
          }
          tabIndex={
            tabIndex ??
            (clickable ? 0 : undefined)
          }
          className={cn(
            cardVariants({
              variant,
              size,
              hoverable,
              clickable,
            }),
            className
          )}
          {...props}
        />
      );
    }
  )
);

Card.displayName = "Card";

const CardHeader = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
  >(
    (
      { className, ...props },
      ref
    ) => (
      <div
        ref={ref}
        className={cn(
          "pb-4",
          className
        )}
        {...props}
      />
    )
  )
);

CardHeader.displayName =
  "CardHeader";

const CardTitle = React.memo(
  React.forwardRef<
    HTMLHeadingElement,
    React.HTMLAttributes<HTMLHeadingElement>
  >(
    (
      { className, ...props },
      ref
    ) => (
      <h3
        ref={ref}
        className={cn(
          "text-lg font-semibold leading-none tracking-tight text-slate-900",
          className
        )}
        {...props}
      />
    )
  )
);

CardTitle.displayName =
  "CardTitle";

const CardDescription =
  React.memo(
    React.forwardRef<
      HTMLParagraphElement,
      React.HTMLAttributes<HTMLParagraphElement>
    >(
      (
        {
          className,
          ...props
        },
        ref
      ) => (
        <p
          ref={ref}
          className={cn(
            "mt-2 text-sm text-slate-500",
            className
          )}
          {...props}
        />
      )
    )
  );

CardDescription.displayName =
  "CardDescription";

const CardContent = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
  >(
    (
      { className, ...props },
      ref
    ) => (
      <div
        ref={ref}
        className={cn(
          className
        )}
        {...props}
      />
    )
  )
);

CardContent.displayName =
  "CardContent";

const CardFooter = React.memo(
  React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
  >(
    (
      { className, ...props },
      ref
    ) => (
      <div
        ref={ref}
        className={cn(
          "mt-4 border-t border-slate-200 pt-4",
          className
        )}
        {...props}
      />
    )
  )
);

CardFooter.displayName =
  "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};

export default Card;