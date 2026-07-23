import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ArrowLeft, Loader2, Navigation, Save } from "lucide-react";

import { setFarm, setFarmSuccess, setFarmError, clearFarmError } from "../../features/farmSlice";
import { updateFarm, getMyFarm } from "../../api/farm.api.js";

import Banner from "../../components/farm/Banner";
import FormField from "../../components/farm/FormField";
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
} from "../../components/farm/farmConstants";

export default function EditFarm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { farm, error } = useSelector((state) => state.farm);

    const [form, setForm] = useState(emptyFarmForm);
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Populate the form from the store, falling back to a fresh fetch
    // (covers a hard refresh landing directly on /farm/edit).
    useEffect(() => {
        const hydrate = (f) => {
            setForm({
                farmName: f.farmName || "",
                crop: f.crop || "",
                state: f.state || "",
                district: f.district || "",
                village: f.village || "",
                area: f.area ?? "",
                areaUnit: f.areaUnit || "acre",
                soilType: f.soilType || "Other",
                irrigationType: f.irrigationType || "Rain-fed",
                latitude: f.latitude ?? "",
                longitude: f.longitude ?? "",
            });
            setLoading(false);
        };

        if (farm) {
            hydrate(farm);
            return;
        }

        (async () => {
            try {
                const res = await getMyFarm();
                const fetched = res.farm || res.data;
                if (!fetched) {
                    navigate("/myFarm");
                    return;
                }
                dispatch(setFarm(fetched));
                hydrate(fetched);
            } catch {
                navigate("/myFarm");
            }
        })();
    }, [farm, dispatch, navigate]);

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
            () => dispatch(setFarmError("Couldn't access your location."))
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validateFarmForm(form);
        setFieldErrors(errors);
        if (Object.keys(errors).length > 0) return;

        setSaving(true);
        dispatch(clearFarmError());
        try {
            const res = await updateFarm(buildFarmPayload(form));
            dispatch(setFarm(res.farm || res.data));
            dispatch(setFarmSuccess("Farm details updated."));
            navigate("/myFarm");
        } catch (err) {
            dispatch(setFarmError(getApiErrorMessage(err, "Couldn't update farm.")));
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50/40 via-white to-white px-4 py-8 sm:px-6 lg:px-10">
            <FarmKeyframes />

            <div className="mx-auto max-w-2xl">
                <button
                    onClick={() => navigate("/myFarm")}
                    className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-emerald-600"
                >
                    <ArrowLeft size={16} /> Back to My Farm
                </button>

                <Banner type="error" message={error} onClose={() => dispatch(clearFarmError())} />

                {loading ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="h-12 animate-pulse rounded-xl bg-emerald-50" />
                        ))}
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="animate-[fadeUp_0.4s_ease-out_both] space-y-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8"
                    >
                        <h1 className="text-lg font-bold text-gray-900">Edit farm details</h1>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <FormField label="Farm name" error={fieldErrors.farmName} className="sm:col-span-2">
                                <input
                                    name="farmName"
                                    value={form.farmName}
                                    onChange={handleFormChange}
                                    className={fieldErrors.farmName ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="Crop" error={fieldErrors.crop} className="sm:col-span-2">
                                <input
                                    name="crop"
                                    value={form.crop}
                                    onChange={handleFormChange}
                                    className={fieldErrors.crop ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="State" error={fieldErrors.state}>
                                <input
                                    name="state"
                                    value={form.state}
                                    onChange={handleFormChange}
                                    className={fieldErrors.state ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="District" error={fieldErrors.district}>
                                <input
                                    name="district"
                                    value={form.district}
                                    onChange={handleFormChange}
                                    className={fieldErrors.district ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="Village" error={fieldErrors.village} className="sm:col-span-2">
                                <input
                                    name="village"
                                    value={form.village}
                                    onChange={handleFormChange}
                                    className={fieldErrors.village ? inputErrorClass : inputClass}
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
                                    className={fieldErrors.area ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="Unit">
                                <select name="areaUnit" value={form.areaUnit} onChange={handleFormChange} className={inputClass}>
                                    {AREA_UNITS.map((u) => (
                                        <option key={u} value={u}>{u}</option>
                                    ))}
                                </select>
                            </FormField>

                            <FormField label="Soil type">
                                <select name="soilType" value={form.soilType} onChange={handleFormChange} className={inputClass}>
                                    {SOIL_TYPES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </FormField>

                            <FormField label="Irrigation type">
                                <select name="irrigationType" value={form.irrigationType} onChange={handleFormChange} className={inputClass}>
                                    {IRRIGATION_TYPES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </FormField>

                            <FormField label="Latitude (optional)" error={fieldErrors.latitude}>
                                <input
                                    name="latitude"
                                    type="number"
                                    step="any"
                                    value={form.latitude}
                                    onChange={handleFormChange}
                                    className={fieldErrors.latitude ? inputErrorClass : inputClass}
                                />
                            </FormField>

                            <FormField label="Longitude (optional)" error={fieldErrors.longitude}>
                                <input
                                    name="longitude"
                                    type="number"
                                    step="any"
                                    value={form.longitude}
                                    onChange={handleFormChange}
                                    className={fieldErrors.longitude ? inputErrorClass : inputClass}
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

                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => navigate("/myFarm")}
                                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 disabled:opacity-60"
                            >
                                {saving ? (
                                    <Loader2 size={16} className="animate-spin" />
                                ) : (
                                    <>
                                        <Save size={16} /> Save changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
