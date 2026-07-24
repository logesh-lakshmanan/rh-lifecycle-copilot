import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getRiskHeatMap } from "@/lib/dashboard-metrics";
import type { RiskLevel } from "@/types";
import { cn } from "@/lib/utils";

function cellTone(risk: RiskLevel, count: number) {
  if (count === 0) return "bg-muted/40 text-muted-foreground";
  if (risk === "Critical") {
    if (count >= 2) return "bg-red-600 text-white";
    return "bg-red-600/20 text-red-700 dark:text-red-300";
  }
  if (risk === "High") {
    if (count >= 2) return "bg-amber-500 text-white";
    return "bg-amber-500/20 text-amber-800 dark:text-amber-300";
  }
  if (risk === "Medium") {
    return "bg-slate-500/15 text-slate-700 dark:text-slate-300";
  }
  return "bg-emerald-600/15 text-emerald-800 dark:text-emerald-300";
}

export function RiskHeatMap() {
  const { categories, risks, cells } = getRiskHeatMap();

  return (
    <Card className="copilot-enter h-full overflow-hidden">
      <CardHeader className="border-b bg-muted/20">
        <CardTitle>Portfolio risk heat map</CardTitle>
        <CardDescription>
          Product counts by category and risk severity
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-separate border-spacing-1 text-center text-xs">
            <caption className="sr-only">
              Heat map of portfolio products by category and risk level
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="px-2 py-1 text-left font-medium text-muted-foreground"
                >
                  Category
                </th>
                {risks.map((risk) => (
                  <th
                    key={risk}
                    scope="col"
                    className="px-2 py-1 font-medium text-muted-foreground"
                  >
                    {risk}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category}>
                  <th
                    scope="row"
                    className="whitespace-nowrap px-2 py-1 text-left font-medium"
                  >
                    {category}
                  </th>
                  {risks.map((risk) => {
                    const cell = cells.find(
                      (entry) =>
                        entry.category === category && entry.risk === risk
                    );
                    const count = cell?.count ?? 0;
                    return (
                      <td key={`${category}-${risk}`} className="p-0">
                        <div
                          className={cn(
                            "flex h-10 items-center justify-center rounded-md font-semibold tabular-nums transition-transform duration-200 hover:scale-[1.03]",
                            cellTone(risk, count)
                          )}
                          title={`${category}: ${count} ${risk}`}
                        >
                          {count}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[11px] text-muted-foreground">
          Darker cells indicate concentrated risk. Scan the Critical and High
          columns first for TAM triage.
        </p>
      </CardContent>
    </Card>
  );
}
