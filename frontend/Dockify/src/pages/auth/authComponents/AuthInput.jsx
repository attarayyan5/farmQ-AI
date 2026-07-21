import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function AuthInput({
  icon: Icon,
  type,
  placeholder,
  value,
  onChange,
  name,
}) {
  const [show, setShow] = useState(false);

  const password = type === "password";

  return (
    <div className="relative">

      <Icon
        size={20}
        className="absolute left-4 top-4 text-green-600"
      />

      <input
        type={password ? (show ? "text" : "password") : type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="
        w-full
        rounded-xl
        border
        border-green-200
        bg-green-50
        py-3
        pl-12
        pr-12
        transition
        focus:border-green-500
        focus:ring-4
        focus:ring-green-100
        outline-none
        "
      />

      {password && (
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-4 top-3.5"
        >
          {show ? (
            <EyeOff size={20} />
          ) : (
            <Eye size={20} />
          )}
        </button>
      )}
    </div>
  );
}