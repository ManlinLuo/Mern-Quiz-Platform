function FormField({ htmlFor, label, hint, error, children }) {
  return (
    <label htmlFor={htmlFor} className="form-field">
      <span className="form-label">{label}</span>
      {children}
      {hint ? <span className="form-hint">{hint}</span> : null}
      {error ? <div className="error form-error">{error}</div> : null}
    </label>
  );
}

export default FormField;
