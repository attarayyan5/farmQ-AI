import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  Leaf,
  MapPin,
  Ruler,
  Calendar,
  Sprout,
  Droplets,
  Edit3,
  Trash2,
  Plus,
  Loader2,
  ShieldCheck,
  Navigation,
} from "lucide-react";

import {
  setFarmLoading,
  setFarm,
  setOtpSent,
  setFarmSuccess,
  clearFarmSuccess,
  setFarmError,
  clearFarmError,
  clearFarm,
} from "../../features/farmSlice";

import {
  sendFarmOTP,
  verifyOTPAndCreateFarm,
  getMyFarm,
  deleteFarm,
} from "../../api/farm.api.js";

import Banner from "../../components/farm/Banner";
import StatCard from "../../components/farm/StatCard";
import OtpInput from "../../components/farm/OtpInput";
import FormField from "../../components/farm/FormField";
import ConfirmModal from "../../components/farm/ConfirmModal";
import FarmKeyframes from "../../components/farm/FarmKeyframes";
import {
  SOIL_TYPES,
  IRRIGATION_TYPES,
  AREA_UNITS,
  emptyFarmForm,
  inputClass,
  inputErrorClass,
  validateFarmForm,
  buildFarmPayload,
  getApiErrorMessage,
} from "../../components/farm/FarmConstants";

export default function MyFarm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { farm, loading, error, success, otpSent } = useSelector(
    (state) => state.farm,
  );

  const [showRegisterFlow, setShowRegisterFlow] = useState(false);
  const [otp, setOtp] = useState("");
  const [form, setForm] = useState(emptyFarmForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // -----------------------------
  // Load farm on mount
  // -----------------------------
  useEffect(() => {
    const fetchFarm = async () => {
      dispatch(setFarmLoading(true));
      try {
        const res = await getMyFarm();
        dispatch(setFarm(res.farm || res.data || null));
      } catch (err) {
        // A 404 here just means "no farm yet" — not a hard error, so
        // we quietly stop the loader instead of showing a red banner.
        dispatch(setFarmLoading(false));
      }
    };
    fetchFarm();
  }, [dispatch]);

  // -----------------------------
  // Auto-dismiss banners
  // -----------------------------
  useEffect(() => {
    if (success) {
      const t = setTimeout(() => dispatch(clearFarmSuccess()), 4000);
      return () => clearTimeout(t);
    }
  }, [success, dispatch]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearFarmError()), 5000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  // -----------------------------
  // Handlers
  // -----------------------------
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      dispatch(setFarmError("Location isn't supported by this browser."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((f) => ({
          ...f,
          latitude: pos.coords.latitude.toFixed(6),
          longitude: pos.coords.longitude.toFixed(6),
        }));
      },
      () => dispatch(setFarmError("Couldn't access your location.")),
    );
  };

  const handleSendOtp = async () => {
    setActionLoading(true);
    dispatch(clearFarmError());
    try {
      await sendFarmOTP();
      dispatch(setOtpSent(true));
      dispatch(setFarmSuccess("OTP sent to your registered email."));
    } catch (err) {
      dispatch(setFarmError(getApiErrorMessage(err, "Couldn't send OTP.")));
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateFarm = async (e) => {
    e.preventDefault();

    const errors = validateFarmForm(form);
    if (otp.length < 6) errors.otp = "Enter the full 6-digit code.";
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setActionLoading(true);
    dispatch(clearFarmError());
    try {
      const payload = { ...buildFarmPayload(form), otp };
      const res = await verifyOTPAndCreateFarm(payload);
      dispatch(setFarm(res.farm || res.data));
      dispatch(setFarmSuccess("Your farm is live. Welcome aboard!"));
      dispatch(setOtpSent(false));
      setShowRegisterFlow(false);
      setForm(emptyFarmForm);
      setOtp("");
      setFieldErrors({});
    } catch (err) {
      dispatch(
        setFarmError(
          getApiErrorMessage(err, "Couldn't verify OTP. Try again."),
        ),
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteFarm = async () => {
    setActionLoading(true);
    try {
      await deleteFarm();
      dispatch(clearFarm());
      dispatch(setFarmSuccess("Farm removed."));
      setShowDeleteConfirm(false);
    } catch (err) {
      dispatch(setFarmError(getApiErrorMessage(err, "Couldn't delete farm.")));
      setShowDeleteConfirm(false);
    } finally {
      setActionLoading(false);
    }
  };

  const locationLine = [farm?.village, farm?.district, farm?.state]
    .filter(Boolean)
    .join(", ");

  // ============================================================
  // Render
  // ============================================================

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-emerald-50/40 via-white to-white px-4 py-8 sm:px-6 lg:px-10">
      <FarmKeyframes />

      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-1 animate-[fadeUp_0.4s_ease-out_both] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
              <Leaf size={16} className="animate-pulse" /> Intelligent
              Agriculture
            </p>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              My Farm
            </h1>
          </div>

          {farm && !loading && (
            <div className="flex gap-2">
              <button
                onClick={() => navigate("/editFarm")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm transition-all duration-200 hover:bg-emerald-50 hover:shadow-md active:scale-95"
              >
                <Edit3 size={16} /> Edit
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 shadow-sm transition-all duration-200 hover:bg-red-50 hover:shadow-md active:scale-95"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          )}
        </div>

        <Banner
          type="success"
          message={success}
          onClose={() => dispatch(clearFarmSuccess())}
        />
        <Banner
          type="error"
          message={error}
          onClose={() => dispatch(clearFarmError())}
        />

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-emerald-100 bg-emerald-50/60"
              />
            ))}
          </div>
        )}

        {/* Empty state — no farm yet */}
        {!loading && !farm && !showRegisterFlow && (
          <div className="animate-[fadeUp_0.5s_ease-out_both] rounded-3xl border border-emerald-100 bg-white p-10 text-center shadow-sm sm:p-16">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md">
              <Sprout size={30} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              You haven't registered a farm yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
              Add your farm to unlock crop management, disease detection and
              weather predictions tailored to your land.
            </p>
            <button
              onClick={() => setShowRegisterFlow(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:brightness-105 active:scale-95"
            >
              <Plus size={18} /> Register Your Farm
            </button>
          </div>
        )}

        {/* Register flow — OTP + details */}
        {!loading && !farm && showRegisterFlow && (
          <div className="mx-auto max-w-lg animate-[scaleIn_0.3s_ease-out_both] rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
            {!otpSent ? (
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <ShieldCheck size={26} />
                </div>
                <h2 className="text-lg font-bold text-gray-900">
                  Verify it's you
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  We'll send a one-time code to your email before you register
                  your farm.
                </p>
                <button
                  onClick={handleSendOtp}
                  disabled={actionLoading}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 disabled:opacity-60"
                >
                  {actionLoading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Send OTP"
                  )}
                </button>
                <button
                  onClick={() => setShowRegisterFlow(false)}
                  className="mt-3 w-full text-sm font-medium text-gray-400 transition-colors hover:text-gray-600"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleCreateFarm}
                noValidate
                className="space-y-4"
              >
                <div className="text-center">
                  <h2 className="text-lg font-bold text-gray-900">
                    Enter the 6-digit code
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Then tell us a bit about your farm.
                  </p>
                </div>

                <OtpInput value={otp} onChange={setOtp} />
                {fieldErrors.otp && (
                  <p className="text-center text-xs font-medium text-red-500">
                    {fieldErrors.otp}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                  <FormField
                    label="Farm name"
                    error={fieldErrors.farmName}
                    className="sm:col-span-2"
                  >
                    <input
                      name="farmName"
                      value={form.farmName}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.farmName ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField
                    label="Crop"
                    error={fieldErrors.crop}
                    className="sm:col-span-2"
                  >
                    <input
                      name="crop"
                      placeholder="e.g. Wheat"
                      value={form.crop}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.crop ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField label="State" error={fieldErrors.state}>
                    <input
                      name="state"
                      value={form.state}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.state ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField label="District" error={fieldErrors.district}>
                    <input
                      name="district"
                      value={form.district}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.district ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField
                    label="Village"
                    error={fieldErrors.village}
                    className="sm:col-span-2"
                  >
                    <input
                      name="village"
                      value={form.village}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.village ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField label="Area" error={fieldErrors.area}>
                    <input
                      name="area"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.area}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.area ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField label="Unit">
                    <select
                      name="areaUnit"
                      value={form.areaUnit}
                      onChange={handleFormChange}
                      className={inputClass}
                    >
                      {AREA_UNITS.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Soil type">
                    <select
                      name="soilType"
                      value={form.soilType}
                      onChange={handleFormChange}
                      className={inputClass}
                    >
                      {SOIL_TYPES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Irrigation type">
                    <select
                      name="irrigationType"
                      value={form.irrigationType}
                      onChange={handleFormChange}
                      className={inputClass}
                    >
                      {IRRIGATION_TYPES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField
                    label="Latitude (optional)"
                    error={fieldErrors.latitude}
                  >
                    <input
                      name="latitude"
                      type="number"
                      step="any"
                      value={form.latitude}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.latitude ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>

                  <FormField
                    label="Longitude (optional)"
                    error={fieldErrors.longitude}
                  >
                    <input
                      name="longitude"
                      type="number"
                      step="any"
                      value={form.longitude}
                      onChange={handleFormChange}
                      className={
                        fieldErrors.longitude ? inputErrorClass : inputClass
                      }
                    />
                  </FormField>
                </div>

                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700"
                >
                  <Navigation size={13} /> Use my current location
                </button>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 disabled:opacity-50"
                >
                  {actionLoading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Verify & Create Farm"
                  )}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Farm dashboard */}
        {!loading && farm && (
          <div className="space-y-6">
            <div className="animate-[fadeUp_0.45s_ease-out_both] relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 p-6 text-white shadow-lg sm:p-8">
              <Leaf
                size={140}
                className="pointer-events-none absolute -right-6 -top-6 rotate-12 text-white/10"
              />
              <p className="text-sm font-medium text-emerald-50/80">
                Farm overview
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                {farm.farmName}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-emerald-50/90">
                <MapPin size={15} />
                {locationLine || "Location not set"}
              </p>
              {farm.latitude != null && farm.longitude != null && (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-50/70">
                  <Navigation size={12} />
                  {farm.latitude}, {farm.longitude}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard icon={Leaf} label="Crop" value={farm.crop} delay={0} />
              <StatCard
                icon={Ruler}
                label="Farm size"
                value={
                  farm.area
                    ? `${farm.area} ${farm.areaUnit}${Number(farm.area) > 1 ? "s" : ""}`
                    : null
                }
                delay={60}
              />
              <StatCard
                icon={Sprout}
                label="Soil type"
                value={farm.soilType}
                delay={120}
              />
              <StatCard
                icon={Droplets}
                label="Irrigation"
                value={farm.irrigationType}
                delay={180}
              />
              <StatCard
                icon={MapPin}
                label="District"
                value={farm.district}
                delay={240}
              />
              <StatCard
                icon={Calendar}
                label="Registered"
                value={
                  farm.createdAt
                    ? new Date(farm.createdAt).toLocaleDateString()
                    : null
                }
                delay={300}
              />
            </div>
          </div>
        )}
      </div>

      {showDeleteConfirm && (
        <ConfirmModal
          icon={Trash2}
          title="Delete this farm?"
          description="This can't be undone. All farm data will be permanently removed."
          confirmLabel="Delete"
          loading={actionLoading}
          tone="danger"
          onConfirm={handleDeleteFarm}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
}
