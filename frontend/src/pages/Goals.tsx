import React, { useEffect, useState } from 'react'
import { Zap } from 'lucide-react'
import { fetchGoals } from '../services/api'

interface Goal {
  id: string
  title: string
  progress: number
  target?: string
}

export function Goals() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchGoals()
        setGoals(data.goals || [])
      } catch (e) {
        console.error('Failed to load goals:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Goals & Achievements</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Track your progress</p>
      </div>

      {goals.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Zap className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
          <p className="text-slate-600 dark:text-slate-400">No goals defined yet. Add goals to MEMORY.md</p>
        </div>
      ) : (
        <div className="space-y-4">
          {goals.map(goal => (
            <div 
              key={goal.id}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900 dark:text-white">{goal.title}</h3>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{goal.progress}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
              {goal.target && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{goal.target}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
