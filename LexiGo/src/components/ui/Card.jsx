export default function Card({ children, className = '', raised = false }) {
  return (
    <div
      className={[
        'card',
        raised ? 'card-raised' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
