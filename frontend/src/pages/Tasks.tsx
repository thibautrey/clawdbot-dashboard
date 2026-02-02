import React, { useEffect, useState } from 'react'
import { CheckSquare, Plus, Clock } from 'lucide-react'
import { fetchTasks } from '../services/api'

interface Task {
  id: string
  title: string
  completed?: boolean
  source: 'heartbeat' | 'cron'
  schedule?: string
  enabled?: boolean
}

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchTasks()
        setTasks(data.tasks || [])
      } catch (e) {
        console.error('Failed to load tasks:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>

  const heartbeatTasks = tasks.filter(t => t.source === 'heartbeat')
  const cronTasks = tasks.filter(t => t.source === 'cron')
  const completedCount = heartbeatTasks.filter(t => t.completed).length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tasks & Scheduling</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {heartbeatTasks.length} tasks + {cronTasks.length} scheduled jobs
        </p>
      </div>

      {/* Heartbeat Tasks */}
      {heartbeatTasks.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">From HEARTBEAT.md</h3>
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-6">
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${heartbeatTasks.length > 0 ? completedCount / heartbeatTasks.length * 100 : 0}%` }}
                />
              </div>
            </div>
            
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {heartbeatTasks.map(task => (
                <div 
                  key={task.id}
                  className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      checked={task.completed || false}
                      readOnly
                      className="w-5 h-5 rounded accent-green-500"
                    />
                    <span className={task.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}>
                      {task.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cron Jobs */}
      {cronTasks.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Scheduled Jobs</h3>
          <div className="space-y-3">
            {cronTasks.map(cron => (
              <div 
                key={cron.id}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-500" />
                      <h4 className="font-semibold text-slate-900 dark:text-white">
                        {cron.title}
                      </h4>
                      {cron.enabled === false && (
                        <span className="px-2 py-0.5 text-xs bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded">
                          Disabled
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 font-mono">
                      {cron.schedule}
                    </p>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 text-right">
                    cron
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
          <CheckSquare className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
          <p className="text-slate-600 dark:text-slate-400">No tasks or crons found</p>
        </div>
      )}
    </div>
  )
}
