import React, { useEffect, useState } from 'react'
import { BarChart3, Brain, Zap, Book, HardDrive } from 'lucide-react'
import { fetchStats, fetchTips, fetchSkills, fetchCacheStatus } from '../services/api'

interface Stats {
  memorySize: number
  dailyLogs: number
  skills: number
  hasMemory: boolean
}

interface Tip {
  id: number
  title: string
  content: string
  icon: string
}

interface Skill {
  id: string
  name: string
  title: string
}

interface CacheStatus {
  cacheSize: number
  cachedKeys: string[]
  ttl: string
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [tips, setTips] = useState<Tip[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [cacheStatus, setCacheStatus] = useState<CacheStatus | null>(null)
  const [tipIndex, setTipIndex] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [s, t, sk, cs] = await Promise.all([
          fetchStats(),
          fetchTips(),
          fetchSkills(),
          fetchCacheStatus()
        ])
        setStats(s)
        setTips(t)
        setSkills(sk)
        setCacheStatus(cs)
      } catch (e) {
        console.error('Failed to load dashboard:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>

  const currentTip = tips[tipIndex % tips.length]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Welcome back to your Clawdbot workspace</p>
        </div>
        {cacheStatus && (
          <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-4 py-2 rounded-lg flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-green-600 dark:text-green-400" />
            <div className="text-sm">
              <p className="font-semibold text-green-900 dark:text-green-200">Cache Active</p>
              <p className="text-xs text-green-700 dark:text-green-300">{cacheStatus.cacheSize} items</p>
            </div>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Brain className="w-5 h-5" />}
          label="Memory Size"
          value={`${(stats?.memorySize ?? 0 / 1024).toFixed(1)} KB`}
          color="blue"
        />
        <StatCard 
          icon={<BarChart3 className="w-5 h-5" />}
          label="Daily Logs"
          value={stats?.dailyLogs ?? 0}
          color="green"
        />
        <StatCard 
          icon={<Zap className="w-5 h-5" />}
          label="Active Skills"
          value={stats?.skills ?? 0}
          color="purple"
        />
        <StatCard 
          icon={<Book className="w-5 h-5" />}
          label="Memory Status"
          value={stats?.hasMemory ? '✅ Active' : '❌ Inactive'}
          color="orange"
        />
      </div>

      {/* Tips Carousel */}
      {currentTip && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="text-3xl">{currentTip.icon}</div>
              <div>
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                  {currentTip.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  {currentTip.content}
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button 
              onClick={() => setTipIndex(Math.max(0, tipIndex - 1))}
              className="text-sm px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              ← Prev
            </button>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center px-3">
              {tipIndex % tips.length + 1} / {tips.length}
            </div>
            <button 
              onClick={() => setTipIndex(tipIndex + 1)}
              className="text-sm px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Skills Overview */}
      {skills.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-4">
            Top Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {skills.map(skill => (
              <div 
                key={skill.id}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <p className="font-medium text-slate-900 dark:text-white text-sm">
                  {skill.title || skill.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {skill.id}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ icon, label, value, color }: any) {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800',
    green: 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800',
    purple: 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800',
    orange: 'bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800',
  }

  return (
    <div className={`rounded-lg border p-4 ${colors[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
        </div>
        <div className="text-slate-600 dark:text-slate-400 opacity-50">
          {icon}
        </div>
      </div>
    </div>
  )
}
