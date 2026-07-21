export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
        🌱
      </div>

      <div>
        <h2 className="font-bold text-xl text-gray-800">
          SmartFarm AI
        </h2>

        <p className="text-xs text-gray-500">
          Future of Agriculture
        </p>
      </div>
    </div>
  );
}