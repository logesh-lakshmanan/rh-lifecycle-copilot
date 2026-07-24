import { ExecutiveCommandCenter } from "@/components/dashboard/ExecutiveCommandCenter";
import { PageHeader } from "@/components/common/PageHeader";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operations"
        title="Lifecycle Command Center"
        description="Executive view of portfolio health, risk, end-of-life pressure, and migration readiness"
      />
      <ExecutiveCommandCenter />
    </>
  );
}
