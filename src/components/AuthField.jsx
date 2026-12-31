import { useState } from "react";

function AuthField({ field }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = field.type === "password";
  const inputType =
    isPassword && passwordVisible ? "text" : field.type || "text";

  return (
    <div className="grid gap-[7px]">
      <label
        className="text-[10px] font-semibold text-[#45483f]"
        htmlFor={field.id}
      >
        {field.label}
      </label>
      <div className="relative">
        <input
          className={`h-[45px] w-full rounded-sm border border-[#e5e4dc] bg-white px-[13px] text-[11px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-[#b1b1a9] focus:border-[#81927e] focus:shadow-[0_0_0_3px_rgb(53_91_67_/_8%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#81927e] ${
            isPassword ? "pr-14" : ""
          }`}
          id={field.id}
          name={field.id}
          type={inputType}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          minLength={field.minLength}
          maxLength={field.maxLength}
          required
        />
        {isPassword && (
          <button
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-0 bg-transparent py-1 text-[9px] font-semibold text-[#74796e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#81927e]"
            type="button"
            onClick={() => setPasswordVisible((visible) => !visible)}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
          >
            {passwordVisible ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}

export default AuthField;
