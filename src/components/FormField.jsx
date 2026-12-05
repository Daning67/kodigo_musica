export default function FormField({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      <p className="error" role="alert">{error?.message}</p>
    </div>
  );
}
