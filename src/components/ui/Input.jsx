export default function Input({
  value,
  onChange,
  onKeyDown,
  placeholder,
  disabled,
  ...props
}) {
  return (
    <input
      className="input-field"
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      disabled={disabled}
      autoComplete="off"
      spellCheck="false"
      autoCapitalize="none"
      {...props}
    />
  );
}
