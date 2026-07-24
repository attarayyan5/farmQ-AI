import { ShieldCheck, Sprout, CalendarDays, BadgeCheck } from "lucide-react";

function StatCard({ icon: Icon, label, value, color = "emerald", delay = 0 }) {
  const colors = {
    emerald: "from-emerald-500 to-green-600",
    blue: "from-blue-500 to-cyan-600",
    purple: "from-purple-500 to-violet-600",
    orange: "from-orange-500 to-amber-600",
  };

  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg animate-[fadeUp_0.5s_ease-out_both]"
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-emerald-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-center gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colors[color]} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            {label}
          </p>

          <p className="truncate mt-1 text-base font-bold text-gray-900">
            {value || "—"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProfileStats({ user, farmName }) {
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm animate-[fadeUp_0.45s_ease-out_both]">
      <h2 className="mb-5 text-xl font-bold text-gray-900">Account Overview</h2>

      <div className="space-y-4">
        <StatCard
          icon={ShieldCheck}
          label="Role"
          value={user?.role || "User"}
          color="blue"
          delay={0}
        />

        <StatCard
          icon={Sprout}
          label="Farm"
          value={farmName || "Not Registered"}
          color="emerald"
          delay={70}
        />

        <StatCard
          icon={CalendarDays}
          label="Joined"
          value={joinedDate}
          color="purple"
          delay={140}
        />

        <StatCard
          icon={BadgeCheck}
          label="Account"
          value="Verified"
          color="orange"
          delay={210}
        />
      </div>
    </div>
  );
}
