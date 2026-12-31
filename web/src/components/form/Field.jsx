function Field({ label, error, htmlFor, children }) {
  return (
    <div className="mb-3 flex flex-col gap-1">
      <label
        htmlFor={htmlFor}
        className="text-xs font-bold tracking-wider text-dark-gray-2"
      >
        {label}
      </label>

      {children}

      {error && <p id={htmlFor && `${htmlFor}-error`} className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}

export default Field;
