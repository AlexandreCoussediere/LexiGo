import ChapterCard from '../components/chapters/ChapterCard';

const Stat = ({ value, label }) => (
  <div className="stat">
    <span className="stat-value">{value}</span>
    <span className="stat-label">{label}</span>
  </div>
);

export default function Home({
  chapters,
  progress,
  generalNote,
  totalPoints,
  completedCount,
  onStartChapter,
}) {
  return (
    <div className="home fade-in">
      <div className="hero">
        <div className="brand">LEXIGO</div>
        <h1>Enrichissez votre vocabulaire littéraire</h1>
        <p className="hero-p">
          Trouvez le maximum de synonymes pertinents pour remplacer le mot en
          gras et enrichir vos commentaires de texte en français.
        </p>
      </div>
      <div className="stats">
        <Stat value={generalNote.toFixed(1)} label="Note générale / 20" />
        <Stat value={totalPoints} label="Points gagnés" />
        <Stat value={`${completedCount} / ${chapters.length}`} label="Chapitres terminés" />
      </div>
      <div className="chapter-list">
        <h2>Tous les chapitres</h2>
        <p className="muted">Accès libre, aucun ordre imposé.</p>
        <div className="chapter-grid">
          {chapters.map((c) => (
            <ChapterCard
              key={c.id}
              chapter={c}
              progress={progress}
              onStart={onStartChapter}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
