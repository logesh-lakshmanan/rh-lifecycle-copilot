"use client";

import { Bell, Menu, Search, X } from "lucide-react";
import { useState } from "react";

import { SidebarBrand, SidebarNav } from "@/components/layout/SidebarNav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/navigation";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-md supports-[backdrop-filter]:bg-background/75 lg:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="hidden min-w-0 lg:block">
          <p className="truncate text-sm font-semibold tracking-tight">
            {siteConfig.name}
          </p>
          <p className="truncate text-[11px] text-muted-foreground">
            Enterprise lifecycle command view
          </p>
        </div>

        <div className="relative ml-auto w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products, risks, migrations..."
            className="h-9 bg-card/80 pl-9 shadow-none"
            aria-label="Search"
            readOnly
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="relative"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
          </Button>
          <ThemeToggle />
          <div className="ml-1 hidden items-center gap-2 sm:flex">
            <Avatar aria-label="User profile placeholder">
              <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                RH
              </AvatarFallback>
            </Avatar>
            <div className="hidden min-w-0 xl:block">
              <p className="truncate text-xs font-medium">Demo User</p>
              <Badge variant="outline" className="h-5 px-1.5 text-[10px] font-normal">
                TAM
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex h-full w-72 flex-col bg-sidebar shadow-2xl">
            <div className="flex items-center justify-between pr-2">
              <SidebarBrand />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close navigation"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <Separator />
            <div className="flex-1 overflow-y-auto py-4">
              <SidebarNav onNavigate={() => setMobileOpen(false)} />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
