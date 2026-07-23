"use client";

import { ArrowRight } from "lucide-react";

import { AssignedTeam } from "@/components/dashboard/assigned-team";
import { CustomerSummary } from "@/components/dashboard/customer-summary";
import { InfrastructureOverview } from "@/components/dashboard/infrastructure-overview";
import { LifecycleTimeline } from "@/components/dashboard/lifecycle-timeline";
import { ProductStatus } from "@/components/dashboard/product-status";
import { RecommendedActions } from "@/components/dashboard/recommended-actions";
import { SupportStatus } from "@/components/dashboard/support-status";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { useCustomer } from "@/contexts/customer-context";

export function DashboardContent() {
  const { customer } = useCustomer();

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`RHV End-of-Life overview for ${customer.name}`}
      >
        <Button disabled>
          Start migration journey
          <ArrowRight className="h-4 w-4" />
        </Button>
      </PageHeader>

      <div className="space-y-6">
        <CustomerSummary customer={customer} />

        <div className="grid gap-6 lg:grid-cols-2">
          <ProductStatus customer={customer} />
          <InfrastructureOverview customer={customer} />
        </div>

        <SupportStatus customer={customer} />

        <div className="grid gap-6 lg:grid-cols-2">
          <RecommendedActions customer={customer} />
          <AssignedTeam customer={customer} />
        </div>

        <LifecycleTimeline customer={customer} />
      </div>
    </>
  );
}
