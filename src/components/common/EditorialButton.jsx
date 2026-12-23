import './EditorialButton.css';

export function EditorialButton({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`lm-btn lm-btn--${variant} lm-btn--${size} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
