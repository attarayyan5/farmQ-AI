export default function AuthButton({
  children,
  loading,
}) {
  return (
    <button
      disabled={loading}
      className="
      w-full
      rounded-xl
      bg-gradient-to-r
      from-green-600
      to-emerald-500
      py-3
      font-semibold
      text-white
      transition
      duration-300
      hover:scale-[1.02]
      hover:shadow-xl
      disabled:opacity-60
      "
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}