import React from 'react'

export interface Stat {
  label: string
  value: string | number
  icon: React.ReactNode
  color?: string
}

export interface Tip {
  id: number
  title: string
  content: string
  icon: string
}

export interface Task {
  id: string
  title: string
  completed: boolean
}

export interface Goal {
  id: string
  title: string
  progress: number
  target?: string
}

export interface Skill {
  id: string
  name: string
  title: string
  path: string
}
