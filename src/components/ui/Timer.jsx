export default function Timer({ seconds }) {
  const cls = ['timer'];
  if (seconds <= 5) cls.push('danger');
  else if (seconds <= 10) cls.push('warn');
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return (
    <div className={cls.join(' ')}>
      {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
    </div>
  );
}
