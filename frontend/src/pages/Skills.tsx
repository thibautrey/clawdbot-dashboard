import React, { useEffect, useState } from 'react'
import { Package, Info, ExternalLink } from 'lucide-react'
import { fetchSkills } from '../services/api'

interface Skill {
  id: string
  name: string
  description: string
  category: string
  path: string
}

interface SkillDetail extends Skill {
  content?: string
}

export function Skills() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null)
  const [skillContent, setSkillContent] = useState<string>('')
  const [loadingDetail, setLoadingDetail] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchSkills()
        setSkills(data.skills || [])
      } catch (e) {
        console.error('Failed to load skills:', e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const loadSkillDetail = async (skill: Skill) => {
    setSelectedSkill(skill)
    setLoadingDetail(true)
    try {
      const response = await fetch(`http://localhost:5174/api/skills/${skill.id}/content`)
      if (response.ok) {
        const text = await response.text()
        setSkillContent(text)
      }
    } catch (e) {
      console.error('Failed to load skill content:', e)
      setSkillContent('Failed to load skill content')
    } finally {
      setLoadingDetail(false)
    }
  }

  if (loading) return <div className="text-center py-12">Loading skills...</div>

  const categories = ['all', ...Array.from(new Set(skills.map(s => s.category).filter(Boolean)))]
  const filtered = filter === 'all' ? skills : skills.filter(s => s.category === filter)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Skills Browser</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {skills.length} installed skills · Organize your agent capabilities
        </p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
              filter === cat
                ? 'bg-blue-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)} ({filtered.filter(s => filter === 'all' || s.category === cat).length})
          </button>
        ))}
      </div>

      {/* Skills Grid & Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grid */}
        <div className="lg:col-span-1">
          {filtered.length > 0 ? (
            <div className="space-y-3 max-h-[70vh] overflow-y-auto">
              {filtered.map(skill => (
                <div
                  key={skill.id}
                  onClick={() => loadSkillDetail(skill)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedSkill?.id === skill.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                      : 'border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <h3 className="font-semibold text-slate-900 dark:text-white truncate">{skill.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{skill.description}</p>
                  <div className="mt-2">
                    <span className="inline-block text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-1 rounded">
                      {skill.category || 'other'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 text-center">
              <Package className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
              <p className="text-slate-600 dark:text-slate-400">No skills found</p>
            </div>
          )}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-2">
          {selectedSkill ? (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 max-h-[70vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white truncate">{selectedSkill.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{selectedSkill.description}</p>
                </div>
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  ✕
                </button>
              </div>

              {/* Meta */}
              <div className="mt-4 space-y-2 pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">ID:</span>
                  <code className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-xs font-mono text-slate-900 dark:text-slate-300">
                    {selectedSkill.id}
                  </code>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Category:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{selectedSkill.category || 'other'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Path:</span>
                  <code className="text-xs text-right text-slate-600 dark:text-slate-400 truncate">
                    {selectedSkill.path}
                  </code>
                </div>
              </div>

              {/* Content */}
              <div className="mt-4">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">SKILL.md Content</h4>
                {loadingDetail ? (
                  <div className="text-center py-8 text-slate-500">Loading...</div>
                ) : (
                  <div className="bg-slate-50 dark:bg-slate-800 rounded p-4 max-h-96 overflow-y-auto">
                    <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words font-mono">
                      {skillContent || 'No content available'}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-12 text-center flex items-center justify-center min-h-[400px]">
              <div>
                <Package className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700 mb-4" />
                <p className="text-slate-600 dark:text-slate-400">Select a skill to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

