import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

export default function ChapterResult({ result, onBackToChapters, onHome }) {
  const { note, points, found, total } = result;
  const bilan =
    note >= 16
      ? 'Excellent ! Votre vocabulaire littéraire est déjà très riche.'
      : note >= 13
      ? 'Très bien. Continuez à explorer les nuances de sens.'
      : note >= 10
      ? 'Bien. Quelques exercices supplémentaires vous feront progresser.'
      : 'Poursuivez l’entraînement pour enrichir votre registre.';

  return (
    <div className="result fade-in">
      <div className="result-card card card-raised">
        <h2>Résultat du chapitre</h2>
        <div className="big-note">
          {note.toFixed(1)}
          <span className="scale">/ 20</span>
        </div>
        <div className="result-stats">
          <div className="stat">
            <span className="stat-value">{points}</span>
            <span className="stat-label">points gagnés</span>
          </div>
          <div className="stat">
            <span className="stat-value">{found}</span>
            <span className="stat-label">synonymes trouvés</span>
          </div>
          <div className="stat">
            <span className="stat-value">{total}</span>
            <span className="stat-label">exercices réalisés</span>
          </div>
        </div>
        <ProgressBar value={found} max={total} label="Progression du chapitre" />
        <p className="bilan">{bilan}</p>
        <div className="result-actions">
          <Button variant="primary" onClick={onBackToChapters}>
            Retour aux chapitres
          </Button>
          <Button variant="outline" onClick={onHome}>
            Accueil
          </Button>
        </div>
      </div>
    </div>
  );
}
