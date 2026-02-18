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
  <div className="grid grid-cols-4 gap-4 border-b border-border/50 py-2 text-xs items-center">
    {/* Coluna 1: # + 6 dígitos */}
    <div className="font-mono text-muted-foreground">
      #{String(log.id).padStart(6, '0').slice(-6)}
    </div>

    {/* Coluna 2: Source Unknown */}
    <div className="text-foreground">Unknown</div>

    {/* Coluna 3: Categoria com quadrado colorido */}
    <div className="flex justify-start">
      <span className={`flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold 
        ${log.category === 'A' ? 'bg-blue-500/20 text-blue-400' :
          log.category === 'B' ? 'bg-purple-500/20 text-purple-400' :
            log.category === 'C' ? 'bg-amber-500/20 text-amber-400' :
              'bg-pink-500/20 text-pink-400'}`}>
        {log.category}
      </span>
    </div>

    {/* Coluna 4: Valor em Roxo */}
    <div className="font-mono text-right font-bold text-[#7c3aed]">
      {Number(log.value).toFixed(2)}
    </div>
  </div>
));


LogRow.displayName = "LogRow"



export function LiveLogStream({ logs }: { logs: LogEntry[] }) {
  return (
    <Card className="border-border bg-card h-full flex flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 shrink-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Live Log Stream
        </CardTitle>
        <div className="text-[10px] bg-muted px-2 py-1 rounded border border-border">
          Buffer: 1000
        </div>
      </CardHeader>

      {/* Container principal com scroll */}
      <CardContent className="flex-1 overflow-y-auto pt-0 relative scrollbar-hide">

        {/* HEADER TRANSPARENTE E STICKY */}
        <div className="grid grid-cols-4 gap-4 py-3 text-[10px] font-bold text-muted-foreground sticky top-0 bg-card/80 backdrop-blur-md z-20 border-b border-border/50 uppercase tracking-wider">
          <div>ID</div>
          <div>Source</div>
          <div>Category</div>
          <div className="text-right">Value</div>
        </div>

        {/* LISTA DE DADOS */}
        <div className="flex flex-col">
          {logs.map((log) => (
            <LogRow key={log.id} log={log} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}