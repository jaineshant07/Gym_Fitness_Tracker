import { exById } from '../lib/exercises'
import { useStore, volume } from '../lib/store'

export default function History() {
  const { state, update } = useStore()
  const ws = state.workouts
  return (
    <div className="space-y-3">
      <h1 className="h">History</h1>
      {ws.length === 0 && <p className="card text-center text-slate-500">No workouts yet. Finish your first one and it appears here.</p>}
      {ws.map((w) => (
        <article key={w.id} className="card">
          <div className="flex justify-between">
            <div><h2 className="font-display text-xl font-bold">{w.name}</h2><p className="text-sm text-slate-500">{new Date(w.start).toLocaleString()} · {Math.round(((w.end ?? w.start) - w.start) / 60000)} min · {Math.round(volume(w))}{state.settings.units}</p></div>
            <button className="btn-ghost text-red-600" onClick={() => confirm('Delete this workout?') && update((s) => ({ ...s, workouts: s.workouts.filter((x) => x.id !== w.id) }))}>Delete</button>
          </div>
          <ul className="mt-2 text-sm">
            {w.exercises.map((e, i) => <li key={i}>{exById(e.exId)?.name}: {e.sets.map((s) => `${s.w}×${s.r}`).join(', ')}</li>)}
          </ul>
          {w.prs.length > 0 && <p className="mt-2 text-sm font-semibold">🏆 PR: {w.prs.join(', ')}</p>}
        </article>
      ))}
    </div>
  )
}