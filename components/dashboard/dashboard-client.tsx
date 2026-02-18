"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { AppSidebar } from "./sidebar"
import { DashboardHeader } from "./header"
import { StatsCards } from "./stats-cards"
import { MetricsChart, type MetricPoint } from "./metrics-chart"
import { LiveLogStream, type LogEntry } from "./live-log-stream"
import { SourcesView } from "./sources-view"
import { HistoryView, type HistoryEntry } from "./history-view"
// IMPORTAÇÃO DA API 
import { fetchDataStream, type StreamData } from "@/lib/api-stream"

const MAX_CHART_POINTS = 100
const MAX_LOG_ENTRIES = 1000
const UI_UPDATE_INTERVAL_MS = 100 // Atualiza a tela 10x por segundo

export function DashboardClient() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isRunning, setIsRunning] = useState(false)

  // Stats
  const [totalRecords, setTotalRecords] = useState(0)
  const [throughput, setThroughput] = useState(0)
  const [latestValue, setLatestValue] = useState(0)
  const [percentChange, setPercentChange] = useState(0)

  // Data States
  const [metrics, setMetrics] = useState<MetricPoint[]>([])
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [history, setHistory] = useState<HistoryEntry[]>([])

  // REFS PARA ALTA PERFORMANCE
  const dataBufferRef = useRef<StreamData[]>([]) // Onde os dados da API "caem" primeiro
  const abortControllerRef = useRef<AbortController | null>(null)
  const uiIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const throughputCounterRef = useRef(0)
  const startTimeRef = useRef<Date | null>(null)
  const totalCountRef = useRef(0)

  const stopIngestion = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    if (uiIntervalRef.current) {
      clearInterval(uiIntervalRef.current)
      uiIntervalRef.current = null
    }

    if (startTimeRef.current) {
      const endTime = new Date()
      const durationSec = Math.round((endTime.getTime() - startTimeRef.current.getTime()) / 1000)
      const durationStr = durationSec > 60 ? `${Math.floor(durationSec / 60)}m ${durationSec % 60}s` : `${durationSec}s`

      setHistory((prev) => [
        {
          id: crypto.randomUUID(),
          date: (startTimeRef.current || new Date()).toLocaleString(),
          duration: durationStr,
          recordsProcessed: totalCountRef.current,
          status: "completed",
        },
        ...prev,
      ])
    }

    setIsRunning(false)
    setThroughput(0)
    startTimeRef.current = null
  }, [])

  const startIngestion = useCallback(async () => {
    // Reset de estados
    totalCountRef.current = 0
    throughputCounterRef.current = 0
    dataBufferRef.current = []
    setTotalRecords(0)
    setLogs([])
    setMetrics([])
    setIsRunning(true)
    startTimeRef.current = new Date()

    const controller = new AbortController()
    abortControllerRef.current = controller;


    uiIntervalRef.current = setInterval(() => {
      if (dataBufferRef.current.length > 0) {
        const batch = dataBufferRef.current.splice(0, 10);
        totalCountRef.current += batch.length;
        throughputCounterRef.current += batch.length;

        const lastItem = batch[batch.length - 1];

        setTotalRecords(totalCountRef.current);
        setLatestValue(lastItem.value);

        // 2. ATUALIZAÇÃO DA TABELA (LOGS)
        setLogs(prev => {
          const updated = [...[...batch].reverse(), ...prev];
          return updated.slice(0, 15);
        });


        // 3. ATUALIZAÇÃO DO GRÁFICO (MÉTRICAS)
        setMetrics(prev => {
          const newPoints: MetricPoint[] = batch.map(d => ({
            id: String(d.id).padStart(6, '0').slice(-6),
            value: Number(d.value)
          }));

          const combined = [...prev, ...newPoints];
          return combined.slice(-30);
        });


      }
    }, 50);


    // 2. CÁLCULO DE THROUGHPUT (A cada 1 segundo)
    const tInterval = setInterval(() => {
      setThroughput(throughputCounterRef.current)
      throughputCounterRef.current = 0
    }, 1000)

    // 3. CONSUMO REAL DA API
    try {
      await fetchDataStream(controller.signal, (chunks) => {
        dataBufferRef.current.push(...chunks) // Apenas empurra para o buffer (muito rápido)
      })
    } catch (err: any) {
      if (err.name !== 'AbortError') console.error("Stream Error:", err)
    } finally {
      clearInterval(tInterval)
      stopIngestion()
    }
  }, [stopIngestion])

  const handleToggleIngestion = useCallback(() => {
    isRunning ? stopIngestion() : startIngestion()
  }, [isRunning, startIngestion, stopIngestion])

  useEffect(() => {
    return () => stopIngestion()
  }, [stopIngestion])

  // O resto do JSX continua igual ao seu...
  const systemStatus = isRunning ? "running" : "idle"

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} systemStatus={systemStatus} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader isRunning={isRunning} onToggleIngestion={handleToggleIngestion} />
        <main className="flex-1 overflow-y-auto p-6">
          {activeTab === "dashboard" && (
            <div className="flex flex-col gap-6">
              <StatsCards totalRecords={totalRecords} throughput={throughput} latestValue={latestValue} percentChange={percentChange} />
              {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
                <MetricsChart data={metrics} />
                <LiveLogStream logs={logs} bufferSize={MAX_LOG_ENTRIES} />
              </div> */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr] h-[400px]">
                {/* O container do gráfico */}
                <div className="min-h-0 h-full">
                  <MetricsChart data={metrics} />
                </div>

                {/* O container da tabela */}
                <div className="min-h-0 h-full">
                  <LiveLogStream logs={logs} />
                </div>
              </div>
            </div>
          )}
          {activeTab === "sources" && <SourcesView />}
          {activeTab === "history" && <HistoryView history={history} />}
        </main>
      </div>
    </div>
  )
}
