"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sample } from "../lib/physics/projectile";

type Series = { key: keyof Sample; label: string; color: string };

const VIEWS: Record<string, { title: string; unit: string; series: Series[] }> =
  {
    height: {
      title: "Height",
      unit: "m",
      series: [{ key: "y", label: "Height", color: "var(--chart-1)" }],
    },
    velocity: {
      title: "Velocity",
      unit: "m/s",
      series: [
        { key: "vx", label: "Horizontal (vx)", color: "var(--chart-1)" },
        { key: "vy", label: "Vertical (vy)", color: "var(--chart-2)" },
      ],
    },
    energy: {
      title: "Energy",
      unit: "J/kg",
      series: [
        { key: "ke", label: "Kinetic", color: "var(--chart-1)" },
        { key: "pe", label: "Potential", color: "var(--chart-2)" },
        { key: "total", label: "Total", color: "var(--chart-3)" },
      ],
    },
  };

export function Graph({ samples }: { samples: Sample[] }) {
  const [view, setView] = useState("height");
  const { series, unit } = VIEWS[view];

  const config = Object.fromEntries(
    series.map((s) => [s.key, { label: s.label, color: s.color }]),
  ) as ChartConfig;

  return (
    <div className="space-y-3">
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          {Object.entries(VIEWS).map(([id, v]) => (
            <TabsTrigger key={id} value={id}>
              {v.title}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <ChartContainer config={config} className="h-64 w-full">
        <LineChart data={samples} margin={{ left: 4, right: 12, top: 8 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="t"
            type="number"
            domain={[0, "dataMax"]}
            tickFormatter={(v) => Number(v).toFixed(1)}
            label={{ value: "time (s)", position: "insideBottom", offset: -2 }}
            height={40}
          />
          <YAxis
            width={48}
            tickFormatter={(v) => Number(v).toFixed(0)}
            label={{ value: unit, angle: -90, position: "insideLeft" }}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(_, p) =>
                  `t = ${Number(p?.[0]?.payload?.t ?? 0).toFixed(2)} s`
                }
              />
            }
          />
          {series.map((s) => (
            <Line
              key={s.key}
              dataKey={s.key}
              type="monotone"
              stroke={`var(--color-${s.key})`}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false} // animation makes live updates look janky
            />
          ))}
        </LineChart>
      </ChartContainer>
    </div>
  );
}
