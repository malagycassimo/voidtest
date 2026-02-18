"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface LogEntry {
  id: string
  source: string
  category: string
  value: number
}

interface LiveLogStreamProps {
  logs: LogEntry[]
  bufferSize: number
}


const LogRow = React.memo(({ log }: { log: LogEntry }) => (
  <div className="grid grid-cols-4 gap-4 border-b border-border/50 py-2 text-xs transition-all duration-300 hover:bg-muted/50 items-center animate-in fade-in slide-in-from-left-2">
    <div className="font-mono text-muted-foreground">
      {String(log.id || '').slice(0, 8)}
    </div>
    <div className="font-medium truncate">{log.source || 'Sensor'}</div>
    <div>
      <Badge variant="secondary" className="text-[10px] font-bold uppercase px-2 py-0">
        {log.category}
      </Badge>
    </div>
    <div className="font-mono text-right font-bold text-primary">
      {Number(log.value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </div>
  </div>
));


LogRow.displayName = "LogRow"

export const LiveLogStream = React.memo(function LiveLogStream({ logs, bufferSize }: LiveLogStreamProps) {
  return (
    <Card className="flex flex-col border-border bg-card h-[400px]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Live Log Stream
        </CardTitle>
        <Badge variant="secondary" className="text-[10px]">
          Buffer: {bufferSize}
        </Badge>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto pt-0">
        <div className="sticky top-0 grid grid-cols-4 gap-4 bg-card py-2 text-[10px] font-bold uppercase text-muted-foreground shadow-sm">
          <div>ID</div>
          <div>Source</div>
          <div>Category</div>
          <div className="text-right">Value</div>
        </div>
        <div className="flex flex-col">
          {logs.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-xs text-muted-foreground">
              Waiting for data stream...
            </div>
          ) : (
            logs.map((log) => <LogRow key={log.id} log={log} />)
          )}
        </div>
      </CardContent>
    </Card>
  )
})