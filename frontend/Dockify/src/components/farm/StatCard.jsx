export default function StatCard({ icon: Icon, label, value, delay = 0 }) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm
                 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg
                 animate-[fadeUp_0.5s_ease-out_both]"
    >
      <div
        className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-emerald-50 transition-transform
                   duration-500 group-hover:scale-150"
      />
      <div className="relative flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-600/70">
            {label}
          </p>
          <p className="truncate text-base font-semibold text-gray-800">
            {value || "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
