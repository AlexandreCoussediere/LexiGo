export default function ProgressBar({ value = 0, max = 10, label }) {
  const pct = max <= 0 ? 0 : Math.min(100, (value / max) * 100);
  return (
    <div className="progress-block">
      <div className="progress-label">
        {label}
        <span className="progress-value">{Math.round(pct)}%</span>
      </div>
      <div className="progress">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
