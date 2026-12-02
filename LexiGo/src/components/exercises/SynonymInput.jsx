import { LEVEL_CLASSES, LEVEL_LABELS } from '../../utils/scoring';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function SynonymInput({
  value,
  onChange,
  onKeyDown,
  onSubmit,
  answers,
  onDelete,
  disabled,
}) {
  const handleKey = (e) => {
    if (e.key === 'Enter') onSubmit();
    if (onKeyDown) onKeyDown(e);
  };
  return (
    <div className="input-group">
      <div className="input-row">
        <Input
          value={value}
          onChange={onChange}
          onKeyDown={handleKey}
          placeholder="Tapez un synonyme…"
          disabled={disabled}
          autoFocus
        />
        <Button
          variant="primary"
          onClick={onSubmit}
          disabled={disabled || !value.trim()}
        >
          Ajouter
        </Button>
      </div>
      <div className="answers-list">
        {answers.map((a) => {
          const cls = LEVEL_CLASSES[a.level] || 'tag-courant';
          return (
            <div key={a.norm} className={`answer-chip ${a.ok ? 'ok' : 'no'}`}>
              {a.input}
              {a.ok && (
                <span className={`badge ${cls}`}>{LEVEL_LABELS[a.level]}</span>
              )}
              <button
                className="chip-delete"
                type="button"
                onClick={() => onDelete(a.norm)}
              >
                ×
              </button>
            </div>
          );
        })}
        {answers.length === 0 && (
          <div className="empty">Aucune réponse pour l’instant.</div>
        )}
      </div>
    </div>
  );
}
