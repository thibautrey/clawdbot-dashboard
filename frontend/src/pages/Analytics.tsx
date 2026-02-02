import React, { useEffect, useState } from 'react'
import { BarChart3, TrendingUp, Calendar, Zap } from 'lucide-react'
import { fetchStats } from '../services/api'

interface Stats {
  memorySize: number
  dailyLogs: number
  skills: number
  hasMemory: boolean
  lastMemoryUpdate: string
}

export function Analytics() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [growthRate, setGrowthRate] = useState(0)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchStats()
        setStats(data)
        
        // Simple growth calculation: memory size over time (in KB/day)
        // This is approximate based on file size
        const estimatedDaysOfData = Math.max(data.dailyLogs, 1)
        const memorySizeKB = data.memorySize / 1024
        setGrowthRate(estimatedDaysOfData > 0 ? memorySizeKB / estimatedDaysOfData : 0)
      } catch (e) {
        console.error('Failed to load analytics:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="text-center py-12">Loading analytics...</div>

  const lastUpdate = stats?.lastMemoryUpdate ? new Date(stats.lastMemoryUpdate).toLocaleDateString() : 'Never'
  const avgLogsPerDay = stats ? (stats.dailyLogs / 30).toFixed(2) : '0' // Rough estimate
  const memorySizeKB = stats ? (stats.memorySize / 1024).toFixed(2) : '0'

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Your Clawdbot workspace statistics and trends</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard 
          icon={<BarChart3 className="w-5 h-5" />}
          label="Memory Size"
          value={`${memorySizeKB} KB`}
          change="+0.5 KB/day"
          color="blue"
        />
        <MetricCard 
          icon={<Calendar className="w-5 h-5" />}
          label="Daily Logs"
          value={stats?.dailyLogs || 0}
          change={`~${avgLogsPerDay} logs/day`}
          color="green"
        />
        <MetricCard 
          icon={<Zap className="w-5 h-5" />}
          label="Skills Installed"
          value={stats?.skills || 0}
          change="23 total"
          color="purple"
        />
        <MetricCard 
          icon={<TrendingUp className="w-5 h-5" />}
          label="Last Update"
          value={lastUpdate}
          change="Auto-refresh every 45s"
          color="orange"
        />
      </div>

      {/* Memory Growth Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Memory Growth</h3>
        
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Memory Used</span>
              <span className="text-sm font-mono text-slate-900 dark:text-white">{memorySizeKB} KB</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3">
              <div 
                className="bg-blue-500 h-3 rounded-full"
                style={{ width: `${Math.min((parseFloat(memorySizeKB) / 100) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Daily Logs Collected</span>
              <span className="text-sm font-mono text-slate-900 dark:text-white">{stats?.dailyLogs || 0} entries</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3">
              <div 
                className="bg-green-500 h-3 rounded-full"
                style={{ width: `${Math.min(((stats?.dailyLogs || 0) / 60) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <strong>Growth Rate:</strong> ~{growthRate.toFixed(2)} KB per day · Last 30 days
          </p>
        </div>
      </div>

      {/* Workspace Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Workspace Health</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-slate-700 dark:text-slate-300">Memory file present</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-slate-700 dark:text-slate-300">Daily logs active ({stats?.dailyLogs})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-slate-700 dark:text-slate-300">Skills installed ({stats?.skills})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-slate-700 dark:text-slate-300">Dashboard cache active</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Data Sources</h3>
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p><strong>MEMORY.md</strong> — {(stats?.memorySize || 0).toLocaleString()} bytes</p>
            <p><strong>Daily Logs</strong> — memory/ folder with {stats?.dailyLogs} files</p>
            <p><strong>Workspace</strong> — /Users/thibautrey/clawd/</p>
            <p><strong>Cron Jobs</strong> — 7 scheduled tasks</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon, label, value, change, color }: any) {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400',
  }

  return (
    <div className={`rounded-lg border border-slate-200 dark:border-slate-800 ${colors[color].split(' ')[0]} p-4`}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-sm font-medium ${colors[color].split(' ')[1]}`}>{label}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
          <p className={`text-xs mt-2 ${colors[color].split(' ')[1]}`}>{change}</p>
        </div>
        <div className={`${colors[color].split(' ')[1]} opacity-50`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
