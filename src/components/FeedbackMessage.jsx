function FeedbackMessage({ error, children, className = "" }) {
  if (!error && !children) return null;

  return (
    <p
      className={`rounded-md px-4 py-3 text-sm ${
        error ? "bg-red-50 text-red-800" : "bg-green-50 text-green-900"
      } ${className}`}
      role={error ? "alert" : "status"}
    >
      {error || children}
    </p>
  );
}

export default FeedbackMessage;
