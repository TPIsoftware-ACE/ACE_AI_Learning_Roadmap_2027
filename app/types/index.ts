export interface Skill {
  icon: string
  name: string
  en: string
  desc: string
  example: string
  output: string
}

export interface RoleCase {
  title: string
  description: string
  output: string
}

export interface Role {
  name: string
  focus: string
  cases: RoleCase[]
}

export type PlanKey = 'core' | 'role' | 'coach' | 'admin'

export interface LearningPlan {
  title: string
  items: string[]
}

export type PhaseKey = 'overview' | 'foundation' | 'application' | 'enablement'

export interface Phase {
  center: string
  subtitle: string
  label: string
  title: string
  description: string
  link: string
  url: string
}

export type CourseType = 'core' | 'role' | 'enable'

export interface Course {
  id: string
  type: CourseType
  role: string
  title: string
  description: string
  audience: string
  scenario: string
  highlights: string[]
  outcomes: string[]
  output: string
}
