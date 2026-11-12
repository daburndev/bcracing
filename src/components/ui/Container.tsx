import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  as?: "div" | "section" | "header" | "footer" | "nav" | "main";
  className?: string;
  children: ReactNode;
};

/** 1440px max width with the 24 / 32 / 64px side gutters. */
export function Container({ as: Tag = "div", className, children }: Props) {
  return (
    <Tag className={cn("mx-auto w-full max-w-site px-gutter md:px-gutter-md lg:px-gutter-lg", className)}>
      {children}
    </Tag>
  );
}
