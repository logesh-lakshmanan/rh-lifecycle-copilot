import { CheckCircle2, HelpCircle, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Customer, SupportServiceStatus } from "@/types/customer";

interface SupportStatusProps {
  customer: Customer;
}

const statusConfig: Record<
  SupportServiceStatus,
  {
    label: string;
    variant: "success" | "warning" | "danger";
    icon: typeof CheckCircle2;
  }
> = {
  supported: { label: "Supported", variant: "success", icon: CheckCircle2 },
  limited: { label: "Limited", variant: "warning", icon: HelpCircle },
  unsupported: { label: "Unsupported", variant: "danger", icon: XCircle },
};

export function SupportStatus({ customer }: SupportStatusProps) {
  const services = customer.support.services;
  const supported = services.filter((s) => s.status === "supported").length;
  const limited = services.filter((s) => s.status === "limited").length;
  const unsupported = services.filter((s) => s.status === "unsupported").length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Support Status</CardTitle>
        <CardDescription>
          Services available under extended life support for{" "}
          {customer.product.version}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {supported}
            </p>
            <p className="text-xs font-medium text-muted-foreground">Supported</p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">
              {limited}
            </p>
            <p className="text-xs font-medium text-muted-foreground">Limited</p>
          </div>
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center">
            <p className="text-2xl font-bold text-red-700 dark:text-red-400">
              {unsupported}
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              Unsupported
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {services.map((service) => {
            const config = statusConfig[service.status];
            const Icon = config.icon;
            return (
              <div
                key={service.name}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    service.status === "supported"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : service.status === "limited"
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-red-600 dark:text-red-400"
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{service.name}</p>
                    <Badge variant={config.variant} className="text-[10px]">
                      {config.label}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
