import { useEffect, useState } from "react";
import { X, Save, Loader2, User, Mail, Phone, MapPin } from "lucide-react";

export default function EditProfileModal({
  open,
  onClose,
  user,
  onSave,
  loading = false,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    district: "",
    country: "",
  });

  const [errors, setErrors] = useState({});

  // -----------------------------
  // Populate Form
  // -----------------------------
  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
        state: user.state || "",
        district: user.district || "",
        country: user.country || "",
      });
    }
  }, [user]);

  // -----------------------------
  // Handle Input
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // -----------------------------
  // Validation
  // -----------------------------
  const validate = () => {
    const err = {};

    if (!form.name.trim()) err.name = "Name is required";

    if (!form.email.trim()) err.email = "Email is required";

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      err.email = "Invalid email";
    }

    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      err.phone = "Phone must contain 10 digits";
    }

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  // -----------------------------
  // Submit
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (onSave) {
      onSave(form);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl animate-[scaleIn_.25s_ease-out_both]">
        {/* Header */}

        <div className="flex items-center justify-between border-b border-emerald-100 px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>

            <p className="mt-1 text-sm text-gray-500">
              Update your SmartFarm AI profile.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div className="grid gap-5 md:grid-cols-2">
            {/* Name */}

            <InputField
              icon={User}
              label="Full Name"
              name="username"
              value={form.username}
              onChange={handleChange}
              error={errors.username}
            />

            {/* Email */}

            <InputField
              icon={Mail}
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />

            {/* Phone */}

            <InputField
              icon={Phone}
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              error={errors.phone}
            />

            {/* State */}

            <InputField
              icon={MapPin}
              label="State"
              name="state"
              value={form.state}
              onChange={handleChange}
            />

            {/* District */}

            <InputField
              icon={MapPin}
              label="District"
              name="district"
              value={form.district}
              onChange={handleChange}
            />

            {/* Country */}

            <InputField
              icon={MapPin}
              label="Country"
              name="country"
              value={form.country}
              onChange={handleChange}
            />
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-3 font-medium transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 font-semibold text-white shadow transition hover:brightness-105 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ================================================= */

function InputField({ icon: Icon, label, error, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <Icon size={18} className="absolute left-3 top-3.5 text-emerald-500" />

        <input
          {...props}
          className={`w-full rounded-xl border py-3 pl-11 pr-4 outline-none transition

          ${
            error
              ? "border-red-400"
              : "border-emerald-100 focus:border-emerald-500"
          }`}
        />
      </div>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
