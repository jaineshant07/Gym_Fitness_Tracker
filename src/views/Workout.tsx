import { useEffect, useState } from 'react'
import { EXERCISES, exById } from '../lib/exercises'
import { bestMap, e1rm, lastSet, uid, useStore, type Workout as W } from '../lib/store'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function Workout({ done }: { done: () => void }) {
  const { state, update } = useStore()
  const w = state.active
  const [now, setNow] = useState(Date.now())
  const [rest, setRest] = useState(0)
  const [pr, setPr] = useState('')
  const [pick, setPick] = useState(false)
  useEffect(() => { const t = setInterval(() => { setNow(Date.now()); setRest((r) => Math.max(0, r - 1)) }, 1000); return () => clearInterval(t) }, [])
  useEffect(() => { if (rest === 0 && navigator.vibrate) navigator.vibrate(0) }, [rest])

  if (!w) {
    return (
      <div className="space-y-4">
        <h1 className="h">Workout</h1>
        <button className="btn w-full" onClick={() => update((s) => ({ ...s, active: { id: uid(), name: 'Workout', start: Date.now(), exercises: [], prs: [] } }))}>Start empty workout</button>
        {state.workouts[0] && (
          <button className="btn-ghost w-full border border-slate-400" onClick={() => {
            const p = state.workouts[0]
            update((s) => ({ ...s, active: { id: uid(), name: p.name, start: Date.now(), prs: [], exercises: p.exercises.map((e) => ({ exId: e.exId, sets: e.sets.map((x) => ({ ...x, done: false })) })) } }))
          }}>Repeat “{state.workouts[0].name}”</button>
        )}
      </div>
    )
  }
  const set = (fn: (w: W) => W) => update((s) => ({ ...s, active: s.active ? fn(s.active) : null }))
  const complete = (ei: number, si: number) => {
    const s = w.exercises[ei].sets[si]
    const best = bestMap(state.workouts)[w.exercises[ei].exId] ?? 0
    const isPr = !s.done && s.type !== 'warmup' && s.w > 0 && best > 0 && e1rm(s.w, s.r) > best
    if (isPr) setPr(`${exById(w.exercises[ei].exId)?.name}: ${s.w}${state.settings.units} × ${s.r}`)
    if (!s.done) setRest(state.settings.restSec)
    set((x) => ({ ...x, prs: isPr ? [...x.prs, exById(x.exercises[ei].exId)?.name ?? ''] : x.prs, exercises: x.exercises.map((e, i) => i !== ei ? e : { ...e, sets: e.sets.map((t, j) => j === si ? { ...t, done: !t.done } : t) }) }))
  }
  const upd = (ei: number, si: number, k: 'w' | 'r', v: number) =>
    set((x) => ({ ...x, exercises: x.exercises.map((e, i) => i !== ei ? e : { ...e, sets: e.sets.map((t, j) => j === si ? { ...t, [k]: v } : t) }) }))
  const finish = () => {
    const f = { ...w, end: Date.now(), exercises: w.exercises.map((e) => ({ ...e, sets: e.sets.filter((s) => s.done) })).filter((e) => e.sets.length) }
    update((s) => ({ ...s, active: null, workouts: f.exercises.length ? [f, ...s.workouts] : s.workouts }))
    done()
  }
  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div><input aria-label="Workout name" className="h bg-transparent" value={w.name} onChange={(e) => set((x) => ({ ...x, name: e.target.value }))} />
          <p className="font-display text-2xl" aria-live="off">{fmt(Math.floor((now - w.start) / 1000))}</p></div>
        <button className="btn" onClick={finish}>Finish</button>
      </div>
      {pr && <div role="status" className="pop rounded-2xl bg-volt p-4 font-display text-2xl font-bold text-ink">🏆 New PR! {pr}<button className="ml-3 text-base underline" onClick={() => setPr('')}>Dismiss</button></div>}
      {w.exercises.map((e, ei) => {
        const last = lastSet(state.workouts, e.exId)
        return (
          <section key={ei} className="card space-y-2">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-xl font-bold">{exById(e.exId)?.name}</h2>
              {last && <span className="text-sm text-slate-500">Last: {last.w}{state.settings.units} × {last.r}</span>}
            </div>
            {e.sets.map((s, si) => (
              <div key={si} className="flex items-center gap-2">
                <span className="w-6 text-center text-slate-500">{si + 1}</span>
                <input type="number" inputMode="decimal" aria-label={`Set ${si + 1} weight`} className="input" value={s.w || ''} placeholder={state.settings.units} onChange={(ev) => upd(ei, si, 'w', +ev.target.value)} />
                <input type="number" inputMode="numeric" aria-label={`Set ${si + 1} reps`} className="input" value={s.r || ''} placeholder="reps" onChange={(ev) => upd(ei, si, 'r', +ev.target.value)} />
                <button aria-label={`Mark set ${si + 1} ${s.done ? 'not done' : 'done'}`} aria-pressed={s.done} onClick={() => complete(ei, si)} className={`h-11 w-11 shrink-0 rounded-xl text-lg font-bold ${s.done ? 'bg-volt text-ink' : 'bg-slate-200 dark:bg-slate-700'}`}>✓</button>
              </div>
            ))}
            <div className="flex gap-2">
              <button className="btn-ghost" onClick={() => set((x) => ({ ...x, exercises: x.exercises.map((q, i) => i !== ei ? q : { ...q, sets: [...q.sets, { w: last?.w ?? q.sets.at(-1)?.w ?? 0, r: last?.r ?? q.sets.at(-1)?.r ?? 0, done: false, type: 'normal' }] }) }))}>+ Add set</button>
              <button className="btn-ghost text-red-600" onClick={() => set((x) => ({ ...x, exercises: x.exercises.filter((_, i) => i !== ei) }))}>Remove exercise</button>
            </div>
          </section>
        )
      })}
      <button className="btn w-full" onClick={() => setPick(true)}>+ Add exercise</button>
      {pick && (
        <div role="dialog" aria-modal="true" aria-label="Pick exercise" className="fixed inset-0 z-30 flex items-end bg-black/50 sm:items-center sm:justify-center">
          <div className="max-h-[80vh] w-full overflow-auto rounded-t-3xl bg-white p-4 dark:bg-slate-800 sm:max-w-md sm:rounded-3xl">
            <div className="mb-2 flex justify-between"><h2 className="h">Add exercise</h2><button className="btn-ghost" onClick={() => setPick(false)}>Close</button></div>
            {EXERCISES.map((e) => (
              <button key={e.id} className="btn-ghost w-full justify-between" onClick={() => { set((x) => ({ ...x, exercises: [...x.exercises, { exId: e.id, sets: [{ w: 0, r: 0, done: false, type: 'normal' }] }] })); setPick(false) }}>
                <span>{e.name}</span><span className="text-sm text-slate-500">{e.muscle}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {rest > 0 && (
        <div role="timer" className="fixed inset-x-4 bottom-24 z-20 mx-auto flex max-w-md items-center justify-between rounded-2xl bg-ink p-4 text-white shadow-xl md:bottom-6">
          <span className="font-display text-3xl font-bold text-volt">Rest {fmt(rest)}</span>
          <span className="flex gap-1"><button className="btn-ghost text-white" onClick={() => setRest(rest + 15)}>+15s</button><button className="btn-ghost text-white" onClick={() => setRest(0)}>Skip</button></span>
        </div>
      )}
    </div>
  )
}