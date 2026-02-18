"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const dataSources = [
  { name: "API Gateway", type: "REST", status: "active" },
  { name: "WebSocket Feed", type: "WS", status: "active" },
  { name: "Kafka Consumer", type: "Stream", status: "inactive" },
  { name: "MQTT Broker", type: "IoT", status: "active" },
]

export function SourcesView() {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-xl font-bold text-primary">Data Sources</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {dataSources.map((source) => (
          <Card key={source.name} className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-sm">
                <span className="text-card-foreground">{source.name}</span>
                <Badge
                  variant="outline"
                  className={
                    source.status === "active"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-border bg-secondary text-muted-foreground"
                  }
                >
                  {source.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Type: {source.type}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
