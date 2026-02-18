"use client"

import { Activity, LayoutDashboard, Database, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  systemStatus: "idle" | "running" | "error"
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "sources", label: "Sources", icon: Database },
  { id: "history", label: "History", icon: Clock },
]

export function AppSidebar({ activeTab, onTabChange, systemStatus }: SidebarProps) {
  return (
    <aside className="flex h-screen w-60 flex-col border-r border-border bg-sidebar">
      <div className="flex items-center gap-2 px-6 py-5">
        <Activity className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold text-sidebar-foreground tracking-tight">
          StreamViz.
        </span>
      </div>

      <nav className="flex-1 px-3 pt-4">
        <ul className="flex flex-col gap-1" role="list">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-sidebar-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              systemStatus === "idle" && "bg-muted-foreground",
              systemStatus === "running" && "bg-emerald-400 animate-pulse",
              systemStatus === "error" && "bg-red-500"
            )}
            aria-hidden="true"
          />
          <span className="text-xs text-muted-foreground">
            {systemStatus === "idle" && "System Idle"}
            {systemStatus === "running" && "Ingesting..."}
            {systemStatus === "error" && "Error"}
          </span>
        </div>
      </div>
    </aside>
  )
}
