export default function FormField({ label, error, className = "", children }) {
  return (
    <div className={className}>
      <label className="mb-1 block text-xs font-medium text-gray-500">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-500 animate-[fadeUp_0.2s_ease-out_both]">
          {error}
        </p>
      )}
    </div>
  );
}
