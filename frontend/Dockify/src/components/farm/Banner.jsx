import { CheckCircle2, XCircle, X } from "lucide-react";

export default function Banner({ type = "success", message, onClose }) {
  if (!message) return null;
  const isSuccess = type === "success";

  return (
    <div
      className={`mb-6 flex items-start gap-3 rounded-xl border px-4 py-3 animate-[slideDown_0.35s_ease-out] ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
      ) : (
        <XCircle size={20} className="mt-0.5 shrink-0" />
      )}
      <p className="flex-1 text-sm font-medium">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="text-current opacity-60 transition-opacity hover:opacity-100"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
