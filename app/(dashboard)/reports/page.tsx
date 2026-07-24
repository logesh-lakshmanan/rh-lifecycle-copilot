import { PageHeader } from "@/components/common/PageHeader";
import { ReportsDashboard } from "@/components/reports/ReportsDashboard";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Analytics"
        title="Reports"
        description="Lifecycle analytics and exportable summaries using mock data"
      />
      <ReportsDashboard />
    </>
  );
}
