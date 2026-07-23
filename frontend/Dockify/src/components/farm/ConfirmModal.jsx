import { Loader2 } from "lucide-react";

export default function ConfirmModal({
  icon: Icon,
  title,
  description,
  confirmLabel = "Confirm",
  loading = false,
  tone = "danger", // "danger" | "primary"
  onConfirm,
  onCancel,
}) {
  const toneClasses =
    tone === "danger"
      ? { iconBg: "bg-red-50 text-red-500", btn: "bg-red-500 hover:bg-red-600" }
      : {
          iconBg: "bg-emerald-50 text-emerald-600",
          btn: "bg-gradient-to-r from-emerald-500 to-green-600 hover:brightness-105",
        };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm animate-[fadeUp_0.2s_ease-out_both]">
      <div className="w-full max-w-sm animate-[scaleIn_0.25s_ease-out_both] rounded-2xl bg-white p-6 shadow-2xl">
        {Icon && (
          <div
            className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full ${toneClasses.iconBg}`}
          >
            <Icon size={22} />
          </div>
        )}
        <h3 className="text-center text-lg font-bold text-gray-900">{title}</h3>
        {description && (
          <p className="mt-1 text-center text-sm text-gray-500">{description}</p>
        )}
        <div className="mt-5 flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 active:scale-95 disabled:opacity-60 ${toneClasses.btn}`}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
