import { useState } from "react";
import { useDispatch } from "react-redux";
import { LogOut, Pencil, ChevronRight, AlertTriangle } from "lucide-react";
import { logout } from "../../features/authThunk";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { updateProfile } from "../../features/profileActions";
function ActionButton({
  icon: Icon,
  title,
  description,
  color,
  onClick,
  danger = false,
  disabled = false,
  delay = 0,
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      style={{ animationDelay: `${delay}ms` }}
      className={`group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] animate-[fadeUp_0.5s_ease-out_both]
      ${
        danger
          ? "border-red-200 bg-red-50 hover:border-red-300 hover:bg-red-100"
          : "border-emerald-100 bg-white hover:border-emerald-300"
      }
      ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
    >
      <div
        className={`absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150 ${color}`}
      />

      <div className="relative flex items-center gap-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon size={20} />
        </div>

        <div className="text-left">
          <h3 className="font-semibold text-gray-900">{title}</h3>

          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
      </div>

      <ChevronRight
        size={20}
        className={`${danger ? "text-red-500" : "text-emerald-500"} transition-transform duration-300 group-hover:translate-x-1`}
      />
    </button>
  );
}

export default function ProfileActions({ onEdit }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    const confirmed = window.confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    try {
      setLoggingOut(true);

      await dispatch(logout()).unwrap();

      navigate("/login");
    } catch (error) {
      console.error(error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm animate-[fadeUp_0.45s_ease-out_both]">
      <h2 className="mb-5 text-xl font-bold text-gray-900">Quick Actions</h2>

      <div className="space-y-4">
        <ActionButton
          icon={Pencil}
          title="Edit Profile"
          description="Available when backend update API is added."
          color="from-emerald-500 to-green-600"
          onClick={onEdit}
          disabled
          delay={0}
        />

        <ActionButton
          icon={AlertTriangle}
          title="Coming Soon"
          description="Change Password feature will be available soon."
          color="from-amber-500 to-orange-600"
          
          delay={80}
        />

        <ActionButton
          icon={LogOut}
          title={loggingOut ? "Logging Out..." : "Logout"}
          description="Sign out from your SmartFarm AI account."
          color="from-red-500 to-rose-600"
          danger
          onClick={handleLogout}
          delay={160}
        />
      </div>
    </div>
  );
}
