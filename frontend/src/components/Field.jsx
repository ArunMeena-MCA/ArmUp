// Labelled input. Use `as` for select/textarea, `hint` for a line of help.
export default function Field({ as: Tag = "input", label, name, error, required, hint, children, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label} {!required && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <Tag
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className="field"
        {...props}
      >
        {children}
      </Tag>
      {hint && !error && <p className="mt-1.5 text-sm text-muted">{hint}</p>}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}
