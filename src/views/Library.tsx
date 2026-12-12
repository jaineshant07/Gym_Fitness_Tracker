import { useState } from 'react'
import { EXERCISES, MUSCLES } from '../lib/exercises'
import { useStore } from '../lib/store'

export default function Library() {
  const { state, update } = useStore()
  const [q, setQ] = useState('')
  const [m, setM] = useState('')
  const [favOnly, setFavOnly] = useState(false)
  const list = EXERCISES.filter((e) => e.name.toLowerCase().includes(q.toLowerCase()) && (!m || e.muscle === m) && (!favOnly || state.favs.includes(e.id)))
  const toggle = (id: string) => update((s) => ({ ...s, favs: s.favs.includes(id) ? s.favs.filter((f) => f !== id) : [...s.favs, id] }))
  return (
    <div className="space-y-4">
      <h1 className="h">Exercises</h1>
      <input className="input" placeholder="Search exercises" aria-label="Search exercises" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="flex flex-wrap gap-2">
        {['', ...MUSCLES].map((x) => (
          <button key={x} onClick={() => setM(x)} aria-pressed={m === x} className={`min-h-[44px] rounded-full px-4 text-sm font-medium ${m === x ? 'bg-ink text-white dark:bg-volt dark:text-ink' : 'bg-white dark:bg-slate-800'}`}>{x || 'All'}</button>
        ))}
        <button onClick={() => setFavOnly(!favOnly)} aria-pressed={favOnly} className={`min-h-[44px] rounded-full px-4 text-sm font-medium ${favOnly ? 'bg-volt text-ink' : 'bg-white dark:bg-slate-800'}`}>★ Favourites</button>
      </div>
      {list.length === 0 && <p className="card text-center text-slate-500">No exercises match. Clear a filter to see more.</p>}
      <ul className="grid gap-2 sm:grid-cols-2">
        {list.map((e) => (
          <li key={e.id} className="card flex items-center justify-between">
            <div><p className="font-semibold">{e.name}</p><p className="text-sm text-slate-500">{e.muscle} · {e.equipment}</p></div>
            <button className="btn-ghost text-xl" aria-label={`Favourite ${e.name}`} onClick={() => toggle(e.id)}>{state.favs.includes(e.id) ? '★' : '☆'}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}