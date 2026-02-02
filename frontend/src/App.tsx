import React, { useEffect, useState } from 'react'
import { Brain, Calendar, CheckSquare, Home, Settings, Zap } from 'lucide-react'
import { Dashboard } from './pages/Dashboard'
import { Tasks } from './pages/Tasks'
import { Goals } from './pages/Goals'
import { Memory } from './pages/Memory'

type Tab = 'dashboard' | 'tasks' | 'goals' | 'memory'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard')
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const navItems = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: Home },
    { id: 'tasks' as Tab, label: 'Tasks', icon: CheckSquare },
    { id: 'goals' as Tab, label: 'Goals', icon: Zap },
    { id: 'memory' as Tab, label: 'Memory', icon: Brain },
  ]

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
        {/* Sidebar */}
        <div className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">Clawd</h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Dashboard</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Settings className="w-4 h-4" />
              <span className="text-sm">{isDark ? '☀️' : '🌙'}</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="ml-64 p-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'tasks' && <Tasks />}
          {activeTab === 'goals' && <Goals />}
          {activeTab === 'memory' && <Memory />}
        </div>
      </div>
    </div>
  )
}

export default App
