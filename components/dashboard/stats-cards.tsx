"use client"

import { Database, Activity, Server, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardsProps {
  totalRecords: number
  throughput: number
  latestValue: number
  percentChange: number
}

export function StatsCards({
  totalRecords,
  throughput,
  latestValue,
  percentChange,
}: StatsCardsProps) {
  const isNegative = percentChange < 0

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card className="border-border bg-card">
        <CardContent className="flex items-start justify-between pt-0">
          <div>
            <p className="text-sm text-muted-foreground">Total Records</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-card-foreground">
                {totalRecords.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">
                {totalRecords}
              </span>
            </div>
          </div>
          <Database className="h-5 w-5 text-primary" />
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardContent className="flex items-start justify-between pt-0">
          <div>
            <p className="text-sm text-muted-foreground">{"Throughput (req/s)"}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-card-foreground">
                {throughput.toLocaleString()}
              </span>
              <span className="text-sm text-muted-foreground">
                {throughput}
              </span>
            </div>
          </div>
          <Activity className="h-5 w-5 text-primary" />
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardContent className="flex items-start justify-between pt-0">
          <div>
            <p className="text-sm text-muted-foreground">Latest Value</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-card-foreground">
                {latestValue.toFixed(2)}
              </span>
              <span
                className={`flex items-center gap-0.5 text-xs font-medium ${
                  isNegative ? "text-red-500" : "text-emerald-400"
                }`}
              >
                {isNegative ? (
                  <TrendingDown className="h-3 w-3" />
                ) : (
                  <TrendingUp className="h-3 w-3" />
                )}
                {isNegative ? "\u25BC" : "\u25B2"} {Math.abs(percentChange).toFixed(1)}%
              </span>
            </div>
          </div>
          <Server className="h-5 w-5 text-primary" />
        </CardContent>
      </Card>
    </div>
  )
}
