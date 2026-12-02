import Button from '../ui/Button';

export default function Header({
  generalNote,
  totalPoints,
  completedCount,
  onHome,
  onChapters,
}) {
  return (
    <header className="app-header card card-raised fade-in">
      <div className="header-inner">
        <div className="brand" onClick={onHome} role="button" tabIndex={0}>
          LEXIGO
        </div>
        <div className="header-meta">
          <div className="meta-item">
            <span className="meta-value">{generalNote.toFixed(1)}</span>
            <span className="meta-label">/ 20 générale</span>
          </div>
          <div className="meta-item">
            <span className="meta-value">{totalPoints}</span>
            <span className="meta-label">points</span>
          </div>
          <div className="meta-item">
            <span className="meta-value">{completedCount}</span>
            <span className="meta-label">chapitres</span>
          </div>
        </div>
        <div className="header-actions">
          <Button variant="outline" onClick={onHome} className="btn-sm">
            Accueil
          </Button>
          <Button variant="primary" onClick={onChapters} className="btn-sm">
            Chapitres
          </Button>
        </div>
      </div>
    </header>
  );
}
