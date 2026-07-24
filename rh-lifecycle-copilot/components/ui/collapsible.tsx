"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

interface CollapsibleProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export function Collapsible({
  title,
  children,
  defaultOpen = false,
  className,
}: CollapsibleProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const panelId = React.useId();

  return (
    <div className={cn("rounded-lg border bg-background", className)}>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-medium transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span
          className={cn(
            "text-muted-foreground transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden
        >
          ▾
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        hidden={!open}
        className={cn(
          "overflow-hidden border-t transition-all duration-200",
          open ? "opacity-100" : "opacity-0"
        )}
      >
        {open ? <div className="space-y-2 px-3 py-3 text-xs">{children}</div> : null}
      </div>
    </div>
  );
}
