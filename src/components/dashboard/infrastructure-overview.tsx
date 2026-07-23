import { Layers, Monitor, Server } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Customer } from "@/types/customer";

interface InfrastructureOverviewProps {
  customer: Customer;
}

const metrics = [
  {
    key: "clusters" as const,
    label: "Clusters",
    icon: Layers,
    description: "RHV-managed clusters",
  },
  {
    key: "hypervisors" as const,
    label: "Hypervisors",
    icon: Server,
    description: "Physical hosts running KVM",
  },
  {
    key: "virtualMachines" as const,
    label: "Virtual Machines",
    icon: Monitor,
    description: "Active workloads",
  },
];

export function InfrastructureOverview({ customer }: InfrastructureOverviewProps) {
  const { infrastructure } = customer;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Infrastructure Overview</CardTitle>
        <CardDescription>
          RHV environment footprint across{" "}
          {infrastructure.regions.length} regions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-3">
          {metrics.map(({ key, label, icon: Icon, description }) => (
            <div
              key={key}
              className="flex flex-col items-center rounded-lg border bg-muted/20 p-5 text-center"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold tracking-tight">
                {infrastructure[key]}
              </p>
              <p className="mt-1 text-sm font-medium">{label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {infrastructure.regions.map((region) => (
            <span
              key={region}
              className="inline-flex items-center rounded-md border bg-background px-2.5 py-1 text-xs font-medium"
            >
              {region}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
