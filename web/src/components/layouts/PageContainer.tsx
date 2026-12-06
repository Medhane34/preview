// src/components/layouts/PageContainer.tsx
import { cn } from "@/lib/cn";
import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  paddingX?: "none" | "sm" | "md" | "lg";
  paddingY?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
  as?: "div" | "main" | "section" | "article" | "header" | "footer";
}

export function PageContainer({
  children,
  maxWidth = "xl",
  paddingX = "md",
  paddingY = "none",
  className,
  as: Component = "div",
}: PageContainerProps) {
  const maxWidthClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-(--container-editorial)",
    full: "max-w-none",
  }[maxWidth];

  const pxClasses = {
    none: "px-0",
    sm: "px-4 sm:px-6",
    md: "px-5 sm:px-8 lg:px-12",
    lg: "px-6 sm:px-10 lg:px-16",
  }[paddingX];

  const pyClasses = {
    none: "py-0",
    sm: "py-6 sm:py-8",
    md: "py-10 sm:py-12 lg:py-16",
    lg: "py-14 sm:py-20 lg:py-28",
    xl: "py-20 sm:py-28 lg:py-36",
  }[paddingY];

  return (
    <Component className={cn("mx-auto w-full", maxWidthClasses, pxClasses, pyClasses, className)}>
      {children}
    </Component>
  );
}
