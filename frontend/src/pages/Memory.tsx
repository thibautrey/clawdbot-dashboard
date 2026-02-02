import React, { useEffect, useState } from 'react'
import { Brain } from 'lucide-react'
import { fetchMemory, fetchDailyMemory } from '../services/api'

export function Memory() {
  const [memory, setMemory] = useState('')
  const [dailyMemory, setDailyMemory] = useState('')
  const [tab, setTab] = useState<'long-term' | 'daily'>('long-term')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [m, dm] = await Promise.all([
          fetchMemory(),
          fetchDailyMemory()
        ])
        setMemory(m.content || '')
        setDailyMemory(dm.content || '')
      } catch (e) {
        console.error('Failed to load memory:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>

  const currentMemory = tab === 'long-term' ? memory : dailyMemory

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Memory</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Your curated memories and daily logs</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setTab('long-term')}
          className={`px-4 py-2 border-b-2 font-medium transition-colors ${
            tab === 'long-term'
              ? 'border-blue-500 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Long-term Memory
        </button>
        <button
          onClick={() => setTab('daily')}
          className={`px-4 py-2 border-b-2 font-medium transition-colors ${
            tab === 'daily'
              ? 'border-blue-500 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Today's Log
        </button>
      </div>

      {/* Content */}
      {currentMemory ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
          <div className="prose dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
            {currentMemory.slice(0, 2000)}
            {currentMemory.length > 2000 && <p className="text-slate-500 dark:text-slate-400 italic mt-4">... (truncated)</p>}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center">
          <Brain className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
          <p className="text-slate-600 dark:text-slate-400">
            {tab === 'long-term' ? 'No long-term memory yet. Start with MEMORY.md' : 'No daily log yet'}
          </p>
        </div>
      )}
    </div>
  )
}
