"use client"

import { Play, Square } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  isRunning: boolean
  onToggleIngestion: () => void
}

export function DashboardHeader({ isRunning, onToggleIngestion }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border bg-background px-6 py-4">
      <h1 className="text-lg font-semibold text-foreground">
        Real-Time Data Ingestion
      </h1>
      <Button
        onClick={onToggleIngestion}
        className={
          isRunning
            ? "bg-red-600 text-white hover:bg-red-700"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }
        size="default"
      >
        {isRunning ? (
          <>
            <Square className="mr-2 h-4 w-4" />
            Stop Ingestion
          </>
        ) : (
          <>
            <Play className="mr-2 h-4 w-4" />
            Start Ingestion
          </>
        )}
      </Button>
    </header>
  )
}
