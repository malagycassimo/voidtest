"use client"

import { Card, CardContent } from "@/components/ui/card"

export interface HistoryEntry {
  id: string
  date: string
  duration: string
  recordsProcessed: number
  status: "completed" | "failed" | "cancelled"
}

interface HistoryViewProps {
  history: HistoryEntry[]
}

export function HistoryView({ history }: HistoryViewProps) {
  return (
    <div className="p-6">
      <h2 className="mb-6 text-xl font-bold text-primary">Ingestion History</h2>
      <Card className="border-border bg-card">
        <CardContent className="p-0">
          <div className="grid grid-cols-4 gap-4 border-b border-border px-6 py-3 text-sm font-medium text-muted-foreground">
            <span>Date</span>
            <span>Duration</span>
            <span>Records Processed</span>
            <span>Status</span>
          </div>
          {history.length === 0 ? (
            <p className="px-6 py-4 text-sm text-muted-foreground">
              No history available yet.
            </p>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-4 gap-4 border-b border-border/50 px-6 py-3 text-sm text-card-foreground"
              >
                <span>{entry.date}</span>
                <span>{entry.duration}</span>
                <span>{entry.recordsProcessed.toLocaleString()}</span>
                <span
                  className={
                    entry.status === "completed"
                      ? "text-emerald-400"
                      : entry.status === "failed"
                      ? "text-red-500"
                      : "text-muted-foreground"
                  }
                >
                  {entry.status}
                </span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
