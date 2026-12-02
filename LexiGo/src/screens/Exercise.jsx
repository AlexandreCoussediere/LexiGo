import { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Timer from '../components/ui/Timer';
import SynonymInput from '../components/exercises/SynonymInput';

export default function Exercise({
  exercise,
  index,
  total,
  answers,
  onSubmit,
  onDelete,
  onTimeUp,
}) {
  const [input, setInput] = useState('');
  const [finished, setFinished] = useState(false);
  const { timeLeft, isRunning } = useTimer({
    duration: 60,
    onEnd: () => {
      onTimeUp();
      setFinished(true);
    },
    autoStart: true,
  });

  const handleKey = (e) => {
    if (e.key === 'Enter') onSubmit(input);
  };

  const parts = exercise.sentence.split(/(\[\[.*?\]\])/);

  const disabled = !isRunning && timeLeft <= 0;

  return (
    <div className="exercise fade-in">
      <div className="exercise-header">
        <div className="progress-text">Exercice {index} / {total}</div>
        <Timer seconds={timeLeft} />
      </div>

      <Card className="sentence-card">
        <div className="sentence">
          {parts.map((p, i) =>
            p.startsWith('[[') && p.endsWith(']]') ? (
              <strong key={i} className="target">
                {p.slice(2, -2)}
              </strong>
            ) : (
              <span key={i}>{p}</span>
            )
          )}
        </div>
      </Card>

      <div className="hint">
        Proposez autant de synonymes pertinents que possible pour remplacer le
        mot en gras dans son contexte.
      </div>

      <SynonymInput
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKey}
        onSubmit={() => onSubmit(exercise.id, input)}
        answers={answers}
        onDelete={(n) => onDelete(exercise.id, n)}
        disabled={disabled}
      />

      <div className="exercise-actions">
        <Button
          variant="outline"
          onClick={() => {
            onTimeUp();
            setFinished(true);
          }}
          disabled={disabled || finished}
        >
          {finished ? 'Correction en cours…' : 'Voir la correction'}
        </Button>
      </div>

      {disabled && !finished && (
        <p className="msg info">
          Temps écoulé ! La saisie est bloquée. Passez à la correction.
        </p>
      )}
    </div>
  );
}
