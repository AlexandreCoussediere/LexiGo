export default function Button({
  children,
  variant = 'primary',
  className = '',
  disabled,
  onClick,
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'btn-primary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  };
  return (
    <button
      type={type}
      className={['btn', variants[variant], className].filter(Boolean).join(' ')}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
