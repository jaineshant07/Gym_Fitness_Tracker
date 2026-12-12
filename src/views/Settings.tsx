import { useStore, type Settings as S } from '../lib/store'

export default function Settings() {
  const { state, update } = useStore()
  const s = state.settings
  const set = (p: Partial<S>) => update((x) => ({ ...x, settings: { ...x.settings, ...p } }))
  const exportData = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }))
    a.download = 'fittrack-export.json'; a.click()
  }
  const row = 'flex items-center justify-between gap-4'
  return (
    <div className="space-y-4">
      <h1 className="h">Settings</h1>
      <div className="card space-y-3">
        <label className={row}>Theme<select className="input !w-40" value={s.theme} onChange={(e) => set({ theme: e.target.value as S['theme'] })}><option value="light">Light</option><option value="dark">Dark</option></select></label>
        <label className={row}>Units<select className="input !w-40" value={s.units} onChange={(e) => set({ units: e.target.value as S['units'] })}><option value="kg">kg</option><option value="lb">lb</option></select></label>
        <label className={row}>Rest timer (sec)<input className="input !w-40" type="number" value={s.restSec} onChange={(e) => set({ restSec: +e.target.value || 60 })} /></label>
        <label className={row}>Calorie target<input className="input !w-40" type="number" value={s.kcal} onChange={(e) => set({ kcal: +e.target.value || 2000 })} /></label>
        <label className={row}>Water goal (glasses)<input className="input !w-40" type="number" value={s.water} onChange={(e) => set({ water: +e.target.value || 8 })} /></label>
        <label className={row}>Height (cm)<input className="input !w-40" type="number" value={s.height} onChange={(e) => set({ height: +e.target.value || 170 })} /></label>
      </div>
      <button className="btn w-full" onClick={exportData}>Export data (JSON)</button>
      <button className="btn-ghost w-full text-red-600" onClick={() => confirm('Erase all FitTrack data on this device?') && (localStorage.clear(), location.reload())}>Delete all data</button>
    </div>
  )
}