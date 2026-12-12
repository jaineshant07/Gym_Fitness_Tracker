import { useState } from 'react'
import { today, uid, useStore } from '../lib/store'

export default function Nutrition() {
  const { state, update } = useStore()
  const [f, setF] = useState({ name: '', kcal: '', p: '', c: '', fat: '' })
  const foods = state.foods.filter((x) => x.date === today())
  const sum = (k: 'kcal' | 'p' | 'c' | 'f') => foods.reduce((a, x) => a + x[k], 0)
  const glasses = state.water[today()] ?? 0
  const add = () => {
    if (!f.name || !+f.kcal) return
    update((s) => ({ ...s, foods: [...s.foods, { id: uid(), date: today(), name: f.name, kcal: +f.kcal, p: +f.p || 0, c: +f.c || 0, f: +f.fat || 0 }] }))
    setF({ name: '', kcal: '', p: '', c: '', fat: '' })
  }
  const pct = Math.min(100, (sum('kcal') / state.settings.kcal) * 100)
  return (
    <div className="space-y-4">
      <h1 className="h">Nutrition</h1>
      <div className="card">
        <p className="font-display text-3xl font-bold">{sum('kcal')} <span className="text-lg text-slate-500">/ {state.settings.kcal} kcal</span></p>
        <div className="my-2 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-ink dark:bg-volt" style={{ width: `${pct}%` }} /></div>
        <p className="text-sm">Protein {sum('p')}g · Carbs {sum('c')}g · Fat {sum('f')}g</p>
      </div>
      <div className="card space-y-2">
        <input className="input" aria-label="Food name" placeholder="Food" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <div className="grid grid-cols-4 gap-2">
          {(['kcal', 'p', 'c', 'fat'] as const).map((k) => <input key={k} className="input" type="number" aria-label={k} placeholder={k === 'kcal' ? 'kcal' : k + ' g'} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />)}
        </div>
        <button className="btn w-full" onClick={add}>Add food</button>
        <ul>{foods.map((x) => <li key={x.id} className="flex justify-between py-1"><span>{x.name} · {x.kcal} kcal</span><button className="text-red-600" aria-label={`Remove ${x.name}`} onClick={() => update((s) => ({ ...s, foods: s.foods.filter((y) => y.id !== x.id) }))}>Remove</button></li>)}</ul>
      </div>
      <div className="card flex items-center justify-between">
        <div><h2 className="font-display text-xl font-bold">Water</h2><p>{glasses} / {state.settings.water} glasses</p></div>
        <div className="flex gap-2">
          <button className="btn-ghost border border-slate-400" aria-label="Remove a glass" onClick={() => update((s) => ({ ...s, water: { ...s.water, [today()]: Math.max(0, glasses - 1) } }))}>−</button>
          <button className="btn" aria-label="Add a glass" onClick={() => update((s) => ({ ...s, water: { ...s.water, [today()]: glasses + 1 } }))}>+ Glass</button>
        </div>
      </div>
    </div>
  )
}