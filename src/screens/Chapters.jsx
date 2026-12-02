import ChapterCard from '../components/chapters/ChapterCard';

export default function Chapters({ chapters, progress, onStartChapter }) {
  return (
    <div className="chapters fade-in">
      <div className="page-header">
        <h2>Les chapitres</h2>
        <p className="muted">Choisissez un thème. Tous les chapitres sont libres.</p>
      </div>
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
  );
}
