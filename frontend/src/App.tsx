import React, { useEffect, useState } from 'react'
import { Brain, CheckSquare, Home, Settings, Zap, BarChart3 } from 'lucide-react'
import { Dashboard } from './pages/Dashboard'
import { Tasks } from './pages/Tasks'
import { Goals } from './pages/Goals'
import { Memory } from './pages/Memory'
import { Analytics } from './pages/Analytics'

type Tab = 'dashboard' | 'tasks' | 'goals' | 'memory' | 'analytics'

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
    { id: 'analytics' as Tab, label: 'Analytics', icon: BarChart3, badge: 'NEW' },
    { id: 'tasks' as Tab, label: 'Tasks', icon: CheckSquare },
    { id: 'goals' as Tab, label: 'Goals', icon: Zap },
    { id: 'memory' as Tab, label: 'Memory', icon: Brain },
  ]

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors flex">
        {/* Sidebar */}
        <div className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-lg">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">Clawd</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Dashboard</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                  activeTab === item.id
                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
            >
              <span>{isDark ? '☀️' : '🌙'}</span>
              <span>Theme</span>
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center pt-1">
              ✨ Auto-syncing
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="ml-64 w-full p-8 overflow-y-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'tasks' && <Tasks />}
          {activeTab === 'goals' && <Goals />}
          {activeTab === 'memory' && <Memory />}
        </div>
      </div>
    </div>
  )
}

export default App
