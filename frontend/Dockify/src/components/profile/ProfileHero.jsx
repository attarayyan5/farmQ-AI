import {
  User,
  Mail,
  Calendar,
  ShieldCheck,
  BadgeCheck,
  Pencil,
  Sparkles,
  Sprout,
} from "lucide-react";

export default function ProfileHero({ user, farmName, onEdit }) {
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not Available";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 p-8 text-white shadow-xl animate-[fadeUp_0.45s_ease-out_both]">
      {/* Decorative Background */}

      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

      <Sparkles
        size={170}
        className="absolute -right-8 top-0 rotate-12 text-white/10"
      />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}

        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {/* Avatar */}

          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/30 bg-white/15 backdrop-blur-md shadow-lg">
              <User size={55} />
            </div>

            <div className="absolute bottom-1 right-1 rounded-full bg-white p-1 text-emerald-600 shadow">
              <BadgeCheck size={18} />
            </div>
          </div>

          {/* Details */}

          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {user?.username || "Unknown User"}
            </h2>

            <div className="mt-3 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur-md">
                <Mail size={15} />

                <span className="text-sm">{user?.email || "No Email"}</span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur-md">
                <ShieldCheck size={15} />

                <span className="text-sm capitalize">
                  {user?.role || "User"}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur-md">
                <Sprout size={15} />

                <span className="text-sm">{farmName || "No Farm"}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-100">
              <Calendar size={16} />
              Joined {joinedDate}
            </div>
          </div>
        </div>

        {/* Right */}

        <div className="flex flex-col items-end gap-4">
          <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md">
            <p className="text-xs uppercase tracking-wider text-emerald-100">
              Account Status
            </p>

            <div className="mt-2 flex items-center gap-2">
              <BadgeCheck size={18} className="text-green-300" />

              <span className="font-semibold">Verified Account</span>
            </div>
          </div>

          <button
            onClick={onEdit}
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/20 bg-white/80 px-5 py-3 font-semibold text-emerald-700 opacity-70 shadow-md"
          >
            <Pencil size={18} />
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
