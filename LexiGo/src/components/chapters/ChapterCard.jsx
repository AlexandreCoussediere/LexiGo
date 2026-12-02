import ProgressBar from '../ui/ProgressBar';

export default function ChapterCard({ chapter, progress, onStart }) {
  const p = progress[chapter.id];
  const done = Boolean(p);
  return (
    <div
      className={`chapter-card accent-${chapter.accent} ${done ? 'completed' : ''}`}
      role="button"
      tabIndex={0}
      onClick={() => onStart(chapter.id)}
      onKeyDown={(e) => e.key === 'Enter' && onStart(chapter.id)}
    >
      <div className="chapter-title">{chapter.title}</div>
      <div className="chapter-desc">{chapter.description}</div>
      <div className="chapter-note">
        <span className="value">{done ? p.note.toFixed(1) : '—'}</span>
        <span className="scale">/ 20</span>
      </div>
      <ProgressBar
        value={done ? p.found : 0}
        max={10}
        label={done ? `${p.found} / ${p.total}` : '10 exercices'}
      />
      <div className="chapter-foot">{done ? 'Terminé' : 'Commencer le chapitre'}</div>
    </div>
  );
}
