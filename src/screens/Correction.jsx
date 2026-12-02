import { normalize } from '../utils/normalize';
import { LEVEL_LABELS, LEVEL_CLASSES } from '../utils/scoring';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

export default function Correction({
  correction,
  index,
  total,
  isLast,
  onNext,
  onFinishChapter,
}) {
  const {
    target,
    sentence,
    accepted,
    rejected,
    score,
    maxScore,
    allSynonyms,
    foundCount,
    totalSynonyms,
  } = correction;
  const note = maxScore <= 0 ? 0 : Math.round((score / maxScore) * 20 * 10) / 10;
  const foundWords = new Set(accepted.map((a) => a.norm));
  const remaining = allSynonyms.filter((s) => !foundWords.has(normalize(s.word)));

  return (
    <div className="correction fade-in">
      <div className="exercise-header">
        <div className="progress-text">Correction — Exercice {index} / {total}</div>
        <span className="chip chip-score">{note.toFixed(1)} / 20</span>
      </div>

      <Card className="sentence-card">
        <div className="sentence">
          {sentence.split(/(\[\[.*?\]\])/).map((p, i) =>
            p.startsWith('[[') && p.endsWith(']]') ? (
              <strong key={i} className="target">{p.slice(2, -2)}</strong>
            ) : (
              <span key={i}>{p}</span>
            )
          )}
        </div>
        <div className="target-note">Mot visé : <strong>{target}</strong></div>
      </Card>

      <div className="score-panel">
        <div className="score-big">
          <span className="score-value">{score}</span>
          <span className="score-scale">pts sur {maxScore}</span>
        </div>
        <ProgressBar value={score} max={maxScore} label="Score de l'exercice" />
        <div className="score-meta">
          <span>{foundCount} / {totalSynonyms} synonymes trouvés</span>
          <span className="muted">{note.toFixed(1)} / 20 sur cet exercice</span>
        </div>
      </div>

      <div className="two-cols">
        <div className="col">
          <h3>✅ Réponses acceptées ({accepted.length})</h3>
          <div className="list">
            {accepted.length ? (
              accepted.map((a) => {
                const cls = LEVEL_CLASSES[a.level] || 'tag-courant';
                return (
                  <div key={a.norm} className="answer-chip ok">
                    {a.input}
                    <span className={`badge ${cls}`}>{LEVEL_LABELS[a.level]}</span>
                    <span className="chip pts">+{a.points}</span>
                  </div>
                );
              })
            ) : (
              <div className="empty">Aucun synonyme accepté.</div>
            )}
          </div>
          {rejected.length && (
            <>
              <h3>⚠️ Réponses non retenues</h3>
              <div className="list">
                {rejected.map((a) => (
                  <div key={a.norm} className="answer-chip no">{a.input}</div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="col">
          <h3>💡 À découvrir ({remaining.length})</h3>
          <div className="list">
            {remaining.length ? (
              remaining.map((s) => {
                const cls = LEVEL_CLASSES[s.level] || 'tag-courant';
                return (
                  <div key={s.word} className="answer-chip">
                    {s.word}
                    <span className={`badge ${cls}`}>{LEVEL_LABELS[s.level]}</span>
                  </div>
                );
              })
            ) : (
              <div className="empty">Vous les avez tous trouvés !</div>
            )}
          </div>
          <p className="muted hint-note">
            Certains synonymes dépendent du contexte : tous ne sont pas
            interchangeables dans cette phrase.
          </p>
        </div>
      </div>

      <div className="exercise-actions">
        {isLast ? (
          <Button variant="primary" onClick={onFinishChapter}>
            Voir le résultat du chapitre
          </Button>
        ) : (
          <Button variant="primary" onClick={onNext}>
            Exercice suivant
          </Button>
        )}
      </div>
    </div>
  );
}
