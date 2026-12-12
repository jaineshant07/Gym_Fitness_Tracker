import { useState } from 'react'
import { LineChart } from '../components/Chart'
import { today, useStore } from '../lib/store'

export default function Progress() {
  const { state, update } = useStore()
  const [w, setW] = useState('')
  const [fat, setFat] = useState('')
  const [waist, setWaist] = useState('')
  const ms = [...state.measures].sort((a, b) => a.date.localeCompare(b.date))
  const last = ms.at(-1)
  const bmi = last ? (last.weight / (state.settings.height / 100) ** 2).toFixed(1) : '–'
  const add = () => {
    if (!+w) return
    update((s) => ({ ...s, measures: [...s.measures.filter((m) => m.date !== today()), { date: today(), weight: +w, fat: +fat || undefined, waist: +waist || undefined }] }))
    setW(''); setFat(''); setWaist('')
  }
  return (
    <div className="space-y-4">
      <h1 className="h">Progress</h1>
      <div className="card space-y-3">
        <h2 className="font-display text-xl font-bold">Log today</h2>
        <div className="grid grid-cols-3 gap-2">
          <input className="input" type="number" aria-label="Weight" placeholder="Weight" value={w} onChange={(e) => setW(e.target.value)} />
          <input className="input" type="number" aria-label="Body fat percent" placeholder="Fat %" value={fat} onChange={(e) => setFat(e.target.value)} />
          <input className="input" type="number" aria-label="Waist" placeholder="Waist" value={waist} onChange={(e) => setWaist(e.target.value)} />
        </div>
        <button className="btn w-full" onClick={add}>Save measurement</button>
      </div>
      <div className="card"><div className="flex justify-between"><h2 className="font-display text-xl font-bold">Weight trend</h2><span>BMI {bmi}</span></div>
        <LineChart label="Weight trend" data={ms.map((m) => ({ x: m.date, y: m.weight }))} /></div>
    </div>
  )
}