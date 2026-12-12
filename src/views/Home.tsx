import { streak, useStore, volume } from '../lib/store'
import { Bars } from '../components/Chart'

export default function Home({ go }: { go: (t: string) => void }) {
  const { state } = useStore()
  const ws = state.workouts
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d })
  const data = days.map((d) => ({ x: d.toLocaleDateString('en', { weekday: 'narrow' }), y: ws.filter((w) => new Date(w.start).toDateString() === d.toDateString()).reduce((a, w) => a + volume(w), 0) }))
  const week = ws.filter((w) => Date.now() - w.start < 7 * 864e5).length
  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-ink p-6 text-white">
        <p className="text-slate-300">{state.active ? 'Workout in progress' : 'Ready when you are'}</p>
        <h1 className="font-display text-5xl font-extrabold uppercase leading-none text-volt">{streak(ws)} day streak</h1>
        <button className="btn mt-4 !bg-volt !text-ink" onClick={() => go('workout')}>{state.active ? 'Resume workout' : 'Start workout'}</button>
      </section>
      <div className="grid grid-cols-3 gap-3">
        <div className="card"><p className="font-display text-3xl font-bold">{week}</p><p className="text-sm text-slate-500">workouts this week</p></div>
        <div className="card"><p className="font-display text-3xl font-bold">{ws.length}</p><p className="text-sm text-slate-500">total workouts</p></div>
        <div className="card"><p className="font-display text-3xl font-bold">{ws.reduce((a, w) => a + w.prs.length, 0)}</p><p className="text-sm text-slate-500">PRs</p></div>
      </div>
      <div className="card"><h2 className="mb-2 font-display text-xl font-bold">Volume, last 7 days ({state.settings.units})</h2><Bars data={data} /></div>
    </div>
  )
}