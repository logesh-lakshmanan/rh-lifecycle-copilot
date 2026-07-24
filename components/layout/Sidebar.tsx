import { SidebarBrand, SidebarNav } from "@/components/layout/SidebarNav";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <SidebarBrand />
      <Separator />
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>
      <div className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground">
          Track EOL risk and plan migrations with confidence.
        </p>
      </div>
    </aside>
  );
}
