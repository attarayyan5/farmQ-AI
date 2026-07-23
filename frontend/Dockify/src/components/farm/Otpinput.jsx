import { useRef } from "react";

export default function OtpInput({ value, onChange, length = 6 }) {
  const inputsRef = useRef([]);

  const handleChange = (i, digit) => {
    if (!/^\d?$/.test(digit)) return;
    const chars = value.split("");
    chars[i] = digit;
    const next = chars.join("").slice(0, length);
    onChange(next);
    if (digit && i < length - 1) inputsRef.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          value={value[i] || ""}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          inputMode="numeric"
          maxLength={1}
          className="h-12 w-10 rounded-xl border-2 border-emerald-100 bg-emerald-50/50 text-center text-lg
                     font-semibold text-gray-800 outline-none transition-all duration-200
                     focus:scale-105 focus:border-emerald-500 focus:bg-white focus:shadow-md sm:h-14 sm:w-12"
        />
      ))}
    </div>
  );
}
