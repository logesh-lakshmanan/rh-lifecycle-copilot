import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { PageHeader } from "@/components/common/PageHeader";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Portfolio overview for Red Hat Lifecycle Copilot"
      />
      <KpiCards />
      <DashboardOverview />
    </>
  );
}
