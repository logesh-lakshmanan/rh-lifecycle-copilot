import { SidebarBrand, SidebarNav } from "@/components/layout/SidebarNav";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur lg:flex">
      <div className="sticky top-0 z-10 bg-sidebar/95 backdrop-blur">
        <SidebarBrand />
        <Separator />
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>
      <div className="border-t border-sidebar-border bg-sidebar/80 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Enterprise demo
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Track EOL risk and plan migrations with confidence.
        </p>
      </div>
    </aside>
  );
}
