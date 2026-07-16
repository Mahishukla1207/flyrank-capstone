import "./FormField.css";

function FormField({
  id,
  label,
  type = "text",
  value,
  error,
  onChange,
  onBlur,
  children,
}) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);
  const describedBy = hasError ? errorId : undefined;

  return (
    <div className={`form-field${hasError ? " form-field--error" : ""}`}>
      <label htmlFor={id}>{label}</label>

      {children ? (
        <select
          id={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={describedBy}
        >
          {children}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={describedBy}
        />
      )}

      {hasError && (
        <p id={errorId} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
