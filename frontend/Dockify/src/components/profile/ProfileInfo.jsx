import { User, Mail, Phone, ShieldCheck, Calendar, Sprout } from "lucide-react";

function InfoCard({ icon: Icon, label, value, delay = 0 }) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="group relative overflow-hidden rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg animate-[fadeUp_0.5s_ease-out_both]"
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-emerald-50 transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
          <Icon size={20} />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
            {label}
          </p>

          <p className="mt-1 break-words text-sm font-semibold text-gray-800">
            {value || "Not Available"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProfileInfo({ user, farmName }) {
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not Available";

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm animate-[fadeUp_0.5s_ease-out_both]">
      {/* Header */}

      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md">
          <User size={20} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Personal Information
          </h2>

          <p className="text-sm text-gray-500">
            SmartFarm AI account information.
          </p>
        </div>
      </div>

      {/* Information Grid */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InfoCard
          icon={User}
          label="Username"
          value={user?.username}
          delay={0}
        />

        <InfoCard icon={Mail} label="Email" value={user?.email} delay={80} />

        <InfoCard icon={Phone} label="Phone" value={user?.phone} delay={160} />

        <InfoCard
          icon={ShieldCheck}
          label="Role"
          value={user?.role}
          delay={240}
        />

        <InfoCard icon={Sprout} label="Farm" value={farmName} delay={320} />

        <InfoCard
          icon={Calendar}
          label="Member Since"
          value={joinedDate}
          delay={400}
        />
      </div>
    </div>
  );
}
