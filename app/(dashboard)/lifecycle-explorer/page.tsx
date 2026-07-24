import { PageHeader } from "@/components/common/PageHeader";
import { LifecycleTable } from "@/components/lifecycle/LifecycleTable";

export default function LifecycleExplorerPage() {
  return (
    <>
      <PageHeader
        title="Lifecycle Explorer"
        description="Browse and filter Red Hat product lifecycle status across your portfolio"
      />
      <LifecycleTable />
    </>
  );
}
