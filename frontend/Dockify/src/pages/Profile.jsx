import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ShieldCheck, User } from "lucide-react";

import Banner from "../components/farm/Banner";

import ProfileHero from "../components/profile/ProfileHero";
import ProfileInfo from "../components/profile/ProfileInfo";
import ProfileStats from "../components/profile/ProfileStats";
import ProfileActions from "../components/profile/ProfileActions";
import ProfileSkeleton from "../components/profile/ProfileSkeleton";
import EditProfileModal from "../components/profile/EditProfileModal";

import {
  clearProfileError,
  clearProfileSuccess,
} from "../features/profileSlice";

import { loadProfile } from "../features/profileActions";

export default function Profile() {
  const dispatch = useDispatch();

  const { user, farmName, loading, error, success } = useSelector(
    (state) => state.profile,
  );

  const [showEditModal, setShowEditModal] = useState(false);

  // ==========================================
  // Load Profile
  // ==========================================

  useEffect(() => {
    dispatch(loadProfile());
  }, [dispatch]);

  // ==========================================
  // Auto Hide Success
  // ==========================================

  useEffect(() => {
    if (!success) return;

    const timer = setTimeout(() => {
      dispatch(clearProfileSuccess());
    }, 3000);

    return () => clearTimeout(timer);
  }, [success, dispatch]);

  // ==========================================
  // Auto Hide Error
  // ==========================================

  useEffect(() => {
    if (!error) return;

    const timer = setTimeout(() => {
      dispatch(clearProfileError());
    }, 5000);

    return () => clearTimeout(timer);
  }, [error, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100/40 pt-20 pb-12 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* ==========================================
            Header
        ========================================== */}

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
              <ShieldCheck size={16} />
              Smart Agriculture
            </div>

            <h1 className="mt-4 text-4xl font-bold text-gray-900">
              My Profile
            </h1>

            <p className="mt-2 text-gray-500">
              View and manage your SmartFarm AI account.
            </p>
          </div>

          <div className="hidden rounded-2xl border border-emerald-100 bg-white px-5 py-4 shadow-sm md:flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white">
              <User size={22} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-emerald-600">
                Logged In
              </p>

              <p className="font-semibold text-gray-800">
                {user?.username || "User"}
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================
            Success Banner
        ========================================== */}

        {success && (
          <Banner
            type="success"
            message={success}
            onClose={() => dispatch(clearProfileSuccess())}
          />
        )}

        {/* ==========================================
            Error Banner
        ========================================== */}

        {error && (
          <Banner
            type="error"
            message={error}
            onClose={() => dispatch(clearProfileError())}
          />
        )}

        {/* ==========================================
            Loading
        ========================================== */}

        {loading ? (
          <ProfileSkeleton />
        ) : (
          <>
            {/* Hero */}

            <ProfileHero
              user={user}
              farmName={farmName}
              onEdit={() => setShowEditModal(true)}
            />

            {/* Content */}

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <ProfileInfo user={user} farmName={farmName} />
              </div>

              <div className="space-y-6">
                <ProfileStats user={user} farmName={farmName} />

                <ProfileActions
                  user={user}
                  onEdit={() => setShowEditModal(true)}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* ==========================================
          Edit Modal
      ========================================== */}

      <EditProfileModal
        open={showEditModal}
        user={user}
        farmName={farmName}
        onClose={() => setShowEditModal(false)}
      />
    </div>
  );
}
