"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPortfolioDistribution } from "@/lib/dashboard-metrics";

const PHASE_COLORS = ["#16a34a", "#64748b", "#d97706", "#dc2626"];

export function PortfolioDistribution() {
  const { phases, categories } = getPortfolioDistribution();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="copilot-enter">
        <CardHeader>
          <CardTitle className="text-base">Lifecycle phase mix</CardTitle>
          <CardDescription>
            How the portfolio is distributed across support phases
          </CardDescription>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={phases}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={84}
                paddingAngle={2}
              >
                {phases.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={PHASE_COLORS[index % PHASE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`${value} products`, "Count"]}
                contentStyle={{
                  borderRadius: 8,
                  borderColor: "hsl(var(--border))",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
            {phases.map((phase, index) => (
              <li key={phase.name} className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: PHASE_COLORS[index % PHASE_COLORS.length],
                  }}
                  aria-hidden
                />
                <span className="text-muted-foreground">{phase.name}</span>
                <span className="ml-auto font-medium tabular-nums">
                  {phase.value}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="copilot-enter">
        <CardHeader>
          <CardTitle className="text-base">Category footprint</CardTitle>
          <CardDescription>
            Where lifecycle exposure concentrates by product family
          </CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categories} layout="vertical" margin={{ left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" allowDecimals={false} fontSize={11} />
              <YAxis
                type="category"
                dataKey="category"
                width={88}
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value) => [`${value} products`, "Count"]}
                contentStyle={{
                  borderRadius: 8,
                  borderColor: "hsl(var(--border))",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="count"
                fill="var(--primary)"
                radius={[0, 6, 6, 0]}
                name="Products"
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
