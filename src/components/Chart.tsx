export function LineChart({ data, label }: { data: { x: string; y: number }[]; label: string }) {
  if (data.length < 2) return <p className="py-6 text-center text-sm text-slate-500">Log at least two entries to see the trend.</p>
  const W = 320, H = 120
  const ys = data.map((d) => d.y), min = Math.min(...ys), max = Math.max(...ys), span = max - min || 1
  const pts = data.map((d, i) => [(i / (data.length - 1)) * W, H - 10 - ((d.y - min) / span) * (H - 20)])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="w-full">
      <polyline fill="none" stroke="#12161C" className="dark:stroke-[#D4F23C]" strokeWidth="3" strokeLinejoin="round" points={pts.map((p) => p.join(',')).join(' ')} />
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#D4F23C" stroke="#12161C" strokeWidth="2" />)}
      <text x="0" y="10" fontSize="10" fill="currentColor">{max}</text>
      <text x="0" y={H} fontSize="10" fill="currentColor">{min}</text>
    </svg>
  )
}
export function Bars({ data }: { data: { x: string; y: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.y))
  return (
    <div className="flex h-28 items-end gap-2" role="img" aria-label="Bar chart">
      {data.map((d) => (
        <div key={d.x} className="flex flex-1 flex-col items-center gap-1">
          <div className="w-full rounded-t-md bg-ink dark:bg-volt" style={{ height: `${(d.y / max) * 100}%`, minHeight: d.y ? 4 : 1 }} />
          <span className="text-xs text-slate-500">{d.x}</span>
        </div>
      ))}
    </div>
  )
}