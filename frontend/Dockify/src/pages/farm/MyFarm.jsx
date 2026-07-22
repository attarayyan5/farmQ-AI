import { useEffect, useState, useRef } from "react";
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
    CheckCircle2,
    XCircle,
    Loader2,
    X,
    ShieldCheck,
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
    updateFarm,
    deleteFarm,
} from "../../api/farm.api.js"; // adjust path to match your project structure

// ============================================================
// Small reusable bits
// ============================================================

const emptyFormState = {
    farmName: "",
    crop: "",
    state: "",
    district: "",
    village: "",
    area: "",
    areaUnit: "acre",
    soilType: "",
    irrigationType: "",
    latitude: "",
    longitude: "",
};

function Banner({ type, message, onClose }) {
    if (!message) return null;
    const isSuccess = type === "success";
    return (
        <div
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 mb-6 animate-[slideDown_0.35s_ease-out] ${isSuccess
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-700"
                }`}
        >
            {isSuccess ? (
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            ) : (
                <XCircle size={20} className="mt-0.5 shrink-0" />
            )}
            <p className="text-sm font-medium flex-1">{message}</p>
            <button
                onClick={onClose}
                className="text-current opacity-60 hover:opacity-100 transition-opacity"
            >
                <X size={16} />
            </button>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, delay = 0 }) {
    return (
        <div
            style={{ animationDelay: `${delay}ms` }}
            className="group relative overflow-hidden rounded-2xl bg-white border border-emerald-100 p-5 shadow-sm
                 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300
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

// 6-digit OTP input
function OtpInput({ value, onChange }) {
    const inputsRef = useRef([]);

    const handleChange = (i, digit) => {
        if (!/^\d?$/.test(digit)) return;
        const chars = value.split("");
        chars[i] = digit;
        const next = chars.join("").slice(0, 6);
        onChange(next);
        if (digit && i < 5) inputsRef.current[i + 1]?.focus();
    };

    const handleKeyDown = (i, e) => {
        if (e.key === "Backspace" && !value[i] && i > 0) {
            inputsRef.current[i - 1]?.focus();
        }
    };

    return (
        <div className="flex justify-center gap-2 sm:gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <input
                    key={i}
                    ref={(el) => (inputsRef.current[i] = el)}
                    value={value[i] || ""}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    inputMode="numeric"
                    maxLength={1}
                    className="h-12 w-10 sm:h-14 sm:w-12 rounded-xl border-2 border-emerald-100 bg-emerald-50/50
                     text-center text-lg font-semibold text-gray-800 outline-none transition-all duration-200
                     focus:border-emerald-500 focus:bg-white focus:scale-105 focus:shadow-md"
                />
            ))}
        </div>
    );
}

// ============================================================
// Main Page
// ============================================================

export default function MyFarm() {
    const dispatch = useDispatch();
    const { farm, loading, error, success, otpSent } = useSelector(
        (state) => state.farm
    );

    const [showRegisterFlow, setShowRegisterFlow] = useState(false);
    const [otp, setOtp] = useState("");
    const [form, setForm] = useState(emptyFormState);
    const [isEditing, setIsEditing] = useState(false);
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
                // A 404 here just means "no farm yet" — not a hard error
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
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSendOtp = async () => {
        setActionLoading(true);
        dispatch(clearFarmError());
        try {
            await sendFarmOTP();
            dispatch(setOtpSent(true));
            dispatch(setFarmSuccess("OTP sent to your registered email."));
        } catch (err) {
            dispatch(
                setFarmError(err?.response?.data?.message || "Couldn't send OTP.")
            );
        } finally {
            setActionLoading(false);
        }
    };

    const handleCreateFarm = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        dispatch(clearFarmError());
        try {
            const payload = {
                otp,
                farmName: form.farmName,
                crop: form.crop,
                state: form.state,
                district: form.district,
                village: form.village,
                area: Number(form.area),
                areaUnit: form.areaUnit,
                soilType: form.soilType,
                irrigationType: form.irrigationType,
                latitude: Number(form.latitude),
                longitude: Number(form.longitude),
            };
            const res = await verifyOTPAndCreateFarm(payload);
            dispatch(setFarm(res.farm || res.data));
            dispatch(setFarmSuccess("Your farm is live. Welcome aboard!"));
            dispatch(setOtpSent(false));
            setShowRegisterFlow(false);
            setForm(emptyFormState);
            setOtp("");
        } catch (err) {
            dispatch(
                setFarmError(
                    err?.response?.data?.message || "Couldn't verify OTP. Try again."
                )
            );
        } finally {
            setActionLoading(false);
        }
    };

    const startEditing = () => {
        setForm({
            farmName: farm?.farmName || "",
            address: farm?.address || "",
            city: farm?.city || "",
            state: farm?.state || "",
            farmSize: farm?.farmSize || "",
            soilType: farm?.soilType || "",
            irrigationType: farm?.irrigationType || "",
            cropTypes: (farm?.cropTypes || []).join(", "),
            establishedDate: farm?.establishedDate?.slice(0, 10) || "",
        });
        setIsEditing(true);
    };

    const handleUpdateFarm = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        dispatch(clearFarmError());
        try {
            const payload = {
                ...form,
                cropTypes: form.cropTypes
                    .split(",")
                    .map((c) => c.trim())
                    .filter(Boolean),
            };
            const res = await updateFarm(payload);
            dispatch(setFarm(res.farm || res.data));
            dispatch(setFarmSuccess("Farm details updated."));
            setIsEditing(false);
        } catch (err) {
            dispatch(
                setFarmError(err?.response?.data?.message || "Couldn't update farm.")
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
            dispatch(
                setFarmError(err?.response?.data?.message || "Couldn't delete farm.")
            );
            setShowDeleteConfirm(false);
        } finally {
            setActionLoading(false);
        }
    };

    // ============================================================
    // Render
    // ============================================================

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 via-white to-white px-4 py-8 sm:px-6 lg:px-10">
            <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>

            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <div className="mb-6 flex flex-col gap-1 animate-[fadeUp_0.4s_ease-out_both] sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                            <Leaf size={16} className="animate-pulse" /> Intelligent Agriculture
                        </p>
                        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                            My Farm
                        </h1>
                    </div>

                    {farm && !loading && (
                        <div className="flex gap-2">
                            <button
                                onClick={startEditing}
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
                    <div className="mx-auto max-w-md animate-[scaleIn_0.3s_ease-out_both] rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">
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
                            <form onSubmit={handleCreateFarm} className="space-y-4">
                                <div className="text-center">
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Enter the 6-digit code
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Then tell us a bit about your farm.
                                    </p>
                                </div>

                                <OtpInput value={otp} onChange={setOtp} />

                                <div className="grid grid-cols-2 gap-3 mt-6">

                                    <input
                                        name="farmName"
                                        placeholder="Farm Name"
                                        value={form.farmName}
                                        onChange={handleFormChange}
                                        className="col-span-2 input"
                                    />

                                    <input
                                        name="crop"
                                        placeholder="Crop"
                                        value={form.crop}
                                        onChange={handleFormChange}
                                        className="col-span-2 input"
                                    />

                                    <input
                                        name="state"
                                        placeholder="State"
                                        value={form.state}
                                        onChange={handleFormChange}
                                        className="input"
                                    />

                                    <input
                                        name="district"
                                        placeholder="District"
                                        value={form.district}
                                        onChange={handleFormChange}
                                        className="input"
                                    />

                                    <input
                                        name="village"
                                        placeholder="Village"
                                        value={form.village}
                                        onChange={handleFormChange}
                                        className="col-span-2 input"
                                    />

                                    <input
                                        name="area"
                                        placeholder="Area"
                                        type="number"
                                        value={form.area}
                                        onChange={handleFormChange}
                                        className="input"
                                    />

                                    <select
                                        name="areaUnit"
                                        value={form.areaUnit}
                                        onChange={handleFormChange}
                                        className="input"
                                    >
                                        <option value="acre">Acre</option>
                                        <option value="hectare">Hectare</option>
                                    </select>

                                    <select
                                        name="soilType"
                                        value={form.soilType}
                                        onChange={handleFormChange}
                                        className="input"
                                    >
                                        <option value="">Soil Type</option>
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Alluvial">Alluvial</option>
                                        <option value="Laterite">Laterite</option>
                                        <option value="Sandy">Sandy</option>
                                        <option value="Clay">Clay</option>
                                    </select>

                                    <select
                                        name="irrigationType"
                                        value={form.irrigationType}
                                        onChange={handleFormChange}
                                        className="input"
                                    >
                                        <option value="">Irrigation</option>
                                        <option value="Drip">Drip</option>
                                        <option value="Sprinkler">Sprinkler</option>
                                        <option value="Flood">Flood</option>
                                        <option value="Rainfed">Rainfed</option>
                                    </select>

                                    <input
                                        name="latitude"
                                        placeholder="Latitude"
                                        type="number"
                                        step="any"
                                        value={form.latitude}
                                        onChange={handleFormChange}
                                        className="input"
                                    />

                                    <input
                                        name="longitude"
                                        placeholder="Longitude"
                                        type="number"
                                        step="any"
                                        value={form.longitude}
                                        onChange={handleFormChange}
                                        className="input"
                                    />

                                </div>

                                <button
                                    type="submit"
                                    disabled={actionLoading || otp.length < 6}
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
                {!loading && farm && !isEditing && (
                    <div className="space-y-6">
                        {/* Hero */}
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
                                {[farm.address, farm.city, farm.state]
                                    .filter(Boolean)
                                    .join(", ")}
                            </p>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <StatCard icon={Ruler} label="Farm size" value={farm.farmSize ? `${farm.farmSize} acres` : null} delay={0} />
                            <StatCard icon={Sprout} label="Soil type" value={farm.soilType} delay={60} />
                            <StatCard icon={Droplets} label="Irrigation" value={farm.irrigationType} delay={120} />
                            <StatCard
                                icon={Leaf}
                                label="Crops"
                                value={farm.cropTypes?.length ? farm.cropTypes.join(", ") : null}
                                delay={180}
                            />
                            <StatCard
                                icon={Calendar}
                                label="Established"
                                value={
                                    farm.establishedDate
                                        ? new Date(farm.establishedDate).toLocaleDateString()
                                        : null
                                }
                                delay={240}
                            />
                            <StatCard icon={MapPin} label="Location" value={farm.city} delay={300} />
                        </div>
                    </div>
                )}

                {/* Edit form */}
                {!loading && farm && isEditing && (
                    <form
                        onSubmit={handleUpdateFarm}
                        className="mx-auto max-w-xl animate-[scaleIn_0.3s_ease-out_both] space-y-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8"
                    >
                        <h2 className="text-lg font-bold text-gray-900">Edit farm details</h2>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input name="farmName" value={form.farmName} onChange={handleFormChange} placeholder="Farm name" className="col-span-2 rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="address" value={form.address} onChange={handleFormChange} placeholder="Address" className="col-span-2 rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="city" value={form.city} onChange={handleFormChange} placeholder="City" className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="state" value={form.state} onChange={handleFormChange} placeholder="State" className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="farmSize" value={form.farmSize} onChange={handleFormChange} placeholder="Size (acres)" className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="soilType" value={form.soilType} onChange={handleFormChange} placeholder="Soil type" className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="irrigationType" value={form.irrigationType} onChange={handleFormChange} placeholder="Irrigation type" className="rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                            <input name="cropTypes" value={form.cropTypes} onChange={handleFormChange} placeholder="Crops (comma separated)" className="col-span-2 rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all focus:border-emerald-500 focus:bg-white" />
                        </div>
                        <div className="flex gap-3 pt-2">
                            <button type="button" onClick={() => setIsEditing(false)} className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50">
                                Cancel
                            </button>
                            <button type="submit" disabled={actionLoading} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 disabled:opacity-60">
                                {actionLoading ? <Loader2 size={16} className="animate-spin" /> : "Save changes"}
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {/* Delete confirmation modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 animate-[fadeUp_0.2s_ease-out_both] backdrop-blur-sm">
                    <div className="w-full max-w-sm animate-[scaleIn_0.25s_ease-out_both] rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                            <Trash2 size={22} />
                        </div>
                        <h3 className="text-center text-lg font-bold text-gray-900">
                            Delete this farm?
                        </h3>
                        <p className="mt-1 text-center text-sm text-gray-500">
                            This can't be undone. All farm data will be permanently removed.
                        </p>
                        <div className="mt-5 flex gap-3">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteFarm}
                                disabled={actionLoading}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-red-600 active:scale-95 disabled:opacity-60"
                            >
                                {actionLoading ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : (
                                    "Delete"
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
