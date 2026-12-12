import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface SetLog { w: number; r: number; done: boolean; type: 'normal' | 'warmup' | 'drop' | 'failure' }
export interface WEx { exId: string; sets: SetLog[] }
export interface Workout { id: string; name: string; start: number; end?: number; exercises: WEx[]; prs: string[] }
export interface Measure { date: string; weight: number; fat?: number; waist?: number }
export interface Food { id: string; date: string; name: string; kcal: number; p: number; c: number; f: number }
export interface Goal { id: string; text: string; target: number; unit: string; current: number }
export interface Settings { theme: 'light' | 'dark'; units: 'kg' | 'lb'; restSec: number; kcal: number; water: number; height: number }
export interface State {
  workouts: Workout[]; active: Workout | null; measures: Measure[]; foods: Food[]
  water: Record<string, number>; goals: Goal[]; favs: string[]; settings: Settings
}

const KEY = 'fittrack-v1'
const initial: State = {
  workouts: [], active: null, measures: [], foods: [], water: {}, goals: [], favs: [],
  settings: { theme: 'light', units: 'kg', restSec: 90, kcal: 2400, water: 8, height: 175 },
}
const load = (): State => {
  try { const s = localStorage.getItem(KEY); return s ? { ...initial, ...JSON.parse(s) } : initial } catch { return initial }
}

interface Ctx { state: State; update: (fn: (s: State) => State) => void }
const C = createContext<Ctx>(null as unknown as Ctx)
export const useStore = () => useContext(C)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage full */ }
    document.documentElement.classList.toggle('dark', state.settings.theme === 'dark')
  }, [state])
  return <C.Provider value={{ state, update: (fn) => setState(fn) }}>{children}</C.Provider>
}

export const uid = () => Math.random().toString(36).slice(2, 10)
export const today = () => new Date().toISOString().slice(0, 10)
/** Epley one-rep-max estimate. */
export const e1rm = (w: number, r: number) => (r <= 1 ? w : w * (1 + r / 30))
export const volume = (w: Workout) => w.exercises.reduce((a, e) => a + e.sets.filter((s) => s.done).reduce((b, s) => b + s.w * s.r, 0), 0)

/** Best e1RM per exercise from finished workouts. */
export function bestMap(ws: Workout[]) {
  const m: Record<string, number> = {}
  ws.forEach((w) => w.exercises.forEach((e) => e.sets.forEach((s) => { if (s.done && s.type !== 'warmup') m[e.exId] = Math.max(m[e.exId] ?? 0, e1rm(s.w, s.r)) })))
  return m
}
export function lastSet(ws: Workout[], exId: string): SetLog | undefined {
  for (const w of ws) { const e = w.exercises.find((x) => x.exId === exId); const s = e?.sets.filter((x) => x.done).pop(); if (s) return s }
}
export function streak(ws: Workout[]) {
  const days = new Set(ws.map((w) => new Date(w.start).toISOString().slice(0, 10)))
  let n = 0; const d = new Date()
  if (!days.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1)
  while (days.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1) }
  return n
}