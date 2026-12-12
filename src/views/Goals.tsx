import { useState } from 'react'
import { e1rm, streak, uid, useStore, type Workout } from '../lib/store'

const badges = (ws: Workout[]) => [
  { n: 'First workout', ok: ws.length >= 1 }, { n: '10 workouts', ok: ws.length >= 10 },
  { n: '100kg club', ok: ws.some((w) => w.exercises.some((e) => e.sets.some((s) => e1rm(s.w, s.r) >= 100))) },
  { n: '7-day streak', ok: streak(ws) >= 7 }, { n: '30-day streak', ok: streak(ws) >= 30 },
]

export default function Goals() {
  const { state, update } = useStore()
  const [text, setText] = useState('')
  const [target, setTarget] = useState('')
  return (
    <div className="space-y-4">
      <h1 className="h">Goals</h1>
      <div className="card flex gap-2">
        <input className="input" aria-label="Goal" placeholder="e.g. Bench 100" value={text} onChange={(e) => setText(e.target.value)} />
        <input className="input !w-24" type="number" aria-label="Target" placeholder="Target" value={target} onChange={(e) => setTarget(e.target.value)} />
        <button className="btn" onClick={() => { if (text && +target) { update((s) => ({ ...s, goals: [...s.goals, { id: uid(), text, target: +target, unit: s.settings.units, current: 0 }] })); setText(''); setTarget('') } }}>Add</button>
      </div>
      {state.goals.length === 0 && <p className="card text-center text-slate-500">No goals yet. Add one above.</p>}
      {state.goals.map((g) => (
        <div key={g.id} className="card">
          <div className="flex justify-between"><b>{g.text}</b><span>{g.current} / {g.target} {g.unit}</span></div>
          <input type="range" aria-label={`${g.text} progress`} className="w-full" min={0} max={g.target} value={g.current} onChange={(e) => update((s) => ({ ...s, goals: s.goals.map((x) => x.id === g.id ? { ...x, current: +e.target.value } : x) }))} />
          <button className="text-sm text-red-600" onClick={() => update((s) => ({ ...s, goals: s.goals.filter((x) => x.id !== g.id) }))}>Delete goal</button>
        </div>
      ))}
      <h2 className="h">Badges</h2>
      <div className="grid grid-cols-2 gap-2">
        {badges(state.workouts).map((b) => <div key={b.n} className={`card font-semibold ${b.ok ? '!bg-volt text-ink' : 'opacity-60'}`}>{b.ok ? '🏅' : '🔒'} {b.n}</div>)}
      </div>
    </div>
  )
}