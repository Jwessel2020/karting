type StatBarProps = {
  label: string
  value: number
}

export function StatBar({ label, value }: StatBarProps) {
  return (
    <div className="stat-bar">
      <label>
        {label} · {value}%
      </label>
      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

