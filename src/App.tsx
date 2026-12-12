import { useState, type ReactNode } from 'react'
import Home from './views/Home'
import Workout from './views/Workout'
import Library from './views/Library'
import History from './views/History'
import Progress from './views/Progress'
import Nutrition from './views/Nutrition'
import Goals from './views/Goals'
import Settings from './views/Settings'

const tabs = [
  ['home', 'Home', '⌂'], ['workout', 'Workout', '＋'], ['history', 'History', '☰'], ['library', 'Exercises', '⚒'],
  ['progress', 'Progress', '↗'], ['nutrition', 'Nutrition', '◔'], ['goals', 'Goals', '★'], ['settings', 'Settings', '⚙'],
] as const

export default function App() {
  const [tab, setTab] = useState<string>('home')
  const views: Record<string, ReactNode> = {
    home: <Home go={setTab} />, workout: <Workout done={() => setTab('history')} />, history: <History />, library: <Library />,
    progress: <Progress />, nutrition: <Nutrition />, goals: <Goals />, settings: <Settings />,
  }
  return (
    <div className="min-h-screen md:flex">
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-10 flex overflow-x-auto bg-ink text-white md:static md:w-56 md:flex-col md:gap-1 md:overflow-visible md:p-4">
        <p className="hidden px-3 py-4 font-display text-3xl font-extrabold uppercase text-volt md:block">FitTrack</p>
        {tabs.map(([id, label, icon]) => (
          <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}
            className={`flex min-h-[56px] min-w-[64px] flex-1 flex-col items-center justify-center gap-0.5 text-xs md:min-h-[44px] md:flex-none md:flex-row md:justify-start md:gap-3 md:rounded-xl md:px-3 md:text-base ${tab === id ? 'text-volt md:bg-white/10' : 'text-slate-300'}`}>
            <span aria-hidden className="text-lg">{icon}</span>{label}
          </button>
        ))}
      </nav>
      <main className="mx-auto w-full max-w-3xl flex-1 p-4 pb-28 md:p-8">{views[tab]}</main>
    </div>
  )
}