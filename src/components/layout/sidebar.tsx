import { SidebarBrand, SidebarNav } from "@/components/layout/sidebar-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <SidebarBrand />
      <Separator />
      <ScrollArea className="flex-1 py-4">
        <SidebarNav />
      </ScrollArea>
      <div className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground">
          Need help? Contact your account team or open a support case.
        </p>
      </div>
    </aside>
  );
}
