"use client"

import React, { useMemo } from "react"
import {
  AreaChart, // Mudamos de LineChart para AreaChart
  Area,      // Mudamos de Line para Area
  // LineChart,
  // Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export interface MetricPoint {

  id: string;
  value: number;
  time?: string;
}

interface MetricsChartProps {
  data: MetricPoint[]
}

// Tooltip customizado para manter a performance e o estilo Dark
function CustomTooltip({ active, payload, label }: {
  active?: boolean
  payload?: Array<{ value: number }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-border bg-card px-3 py-2 shadow-lg">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">
        {payload[0].value.toFixed(4)}
      </p>
    </div>
  )
}



export const MetricsChart = React.memo(function MetricsChart({ data }: MetricsChartProps) {
  return (
    <Card className="border-border bg-card h-full flex flex-col overflow-hidden">
      <CardHeader className="pb-2 shrink-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Real-time Value Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-0 pr-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
          >
            {/* DEFINIÇÃO DO GRADIENTE */}
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e1e45"
              vertical={false}
            />
            <XAxis
              dataKey="id"
              stroke="#6b7280"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `#${val}`}
              minTickGap={30}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              domain={[0, 1000]}
              ticks={[0, 250, 500, 750, 1000]}
            />
            <Tooltip content={<CustomTooltip />} isAnimationActive={false} />

            {/* O COMPONENTE AREA COM O GRADIENTE APLICADO */}
            <Area
              type="monotone"
              dataKey="value"
              stroke="#7c3aed"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)" // Referência ao ID do gradiente acima
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
})