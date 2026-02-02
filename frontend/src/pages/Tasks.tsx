import React, { useEffect, useState } from 'react'
import { CheckSquare, Plus } from 'lucide-react'
import { fetchTasks } from '../services/api'

interface Task {
  id: string
  title: string
  completed: boolean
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

  const completedCount = tasks.filter(t => t.completed).length

  if (loading) return <div className="text-center py-12">Loading...</div>

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Tasks & Scheduling</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {completedCount} of {tasks.length} completed
        </p>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
          <CheckSquare className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
          <p className="text-slate-600 dark:text-slate-400">No tasks found. Check HEARTBEAT.md</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6">
            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${completedCount / tasks.length * 100}%` }}
              />
            </div>
          </div>
          
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {tasks.map(task => (
              <div 
                key={task.id}
                className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    checked={task.completed}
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
      )}
    </div>
  )
}
