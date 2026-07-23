// Keep these in sync with the backend Farm schema enums —
// mismatches here are the #1 cause of silent 400s from the API.

export const SOIL_TYPES = [
  "Black",
  "Red",
  "Alluvial",
  "Laterite",
  "Clay",
  "Sandy",
  "Loamy",
  "Other",
];

export const IRRIGATION_TYPES = [
  "Rain-fed",
  "Drip",
  "Sprinkler",
  "Canal",
  "Tube Well",
  "Other",
];

export const AREA_UNITS = ["acre", "hectare"];

export const emptyFarmForm = {
  farmName: "",
  crop: "",
  state: "",
  district: "",
  village: "",
  area: "",
  areaUnit: "acre",
  soilType: "Other",
  irrigationType: "Rain-fed",
  latitude: "",
  longitude: "",
};

// Shared Tailwind classes so every input/select in the app looks identical
export const inputClass =
  "w-full rounded-xl border bg-emerald-50/40 px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:bg-white " +
  "border-emerald-100 focus:border-emerald-500";

export const inputErrorClass =
  "w-full rounded-xl border bg-red-50/40 px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:bg-white " +
  "border-red-300 focus:border-red-500";

/**
 * Validates a farm form object against the schema's required fields.
 * Returns an { fieldName: "message" } map — empty object means valid.
 */
export function validateFarmForm(form) {
  const errors = {};

  if (!form.farmName?.trim()) errors.farmName = "Farm name is required.";
  if (!form.crop?.trim()) errors.crop = "Crop is required.";
  if (!form.state?.trim()) errors.state = "State is required.";
  if (!form.district?.trim()) errors.district = "District is required.";
  if (!form.village?.trim()) errors.village = "Village is required.";

  if (form.area === "" || form.area === null || form.area === undefined) {
    errors.area = "Area is required.";
  } else if (Number.isNaN(Number(form.area)) || Number(form.area) <= 0) {
    errors.area = "Area must be a positive number.";
  }

  if (form.latitude !== "" && form.latitude !== null && form.latitude !== undefined) {
    const lat = Number(form.latitude);
    if (Number.isNaN(lat) || lat < -90 || lat > 90) {
      errors.latitude = "Latitude must be between -90 and 90.";
    }
  }

  if (form.longitude !== "" && form.longitude !== null && form.longitude !== undefined) {
    const lng = Number(form.longitude);
    if (Number.isNaN(lng) || lng < -180 || lng > 180) {
      errors.longitude = "Longitude must be between -180 and 180.";
    }
  }

  return errors;
}

/** Builds the JSON payload the API expects from raw form state. */
export function buildFarmPayload(form) {
  return {
    farmName: form.farmName.trim(),
    crop: form.crop.trim(),
    state: form.state.trim(),
    district: form.district.trim(),
    village: form.village.trim(),
    area: Number(form.area),
    areaUnit: form.areaUnit,
    soilType: form.soilType,
    irrigationType: form.irrigationType,
    latitude: form.latitude === "" ? null : Number(form.latitude),
    longitude: form.longitude === "" ? null : Number(form.longitude),
  };
}

/** Extracts a readable message from an API error, with a sane fallback. */
export function getApiErrorMessage(err, fallback) {
  return (
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    err?.message ||
    fallback
  );
}