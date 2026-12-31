import { Link } from "react-router-dom";
import AuthField from "./AuthField.jsx";

function AuthForm({
  config,
  isAdmin,
  onSubmit,
  isSubmitting = false,
  status,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit?.(event);
  }

  return (
    <>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        {config.fields.map((field) => (
          <AuthField key={field.id} field={field} />
        ))}

        {config.showRemember && (
          <div className="-mt-0.5 flex items-center justify-between text-[10px]">
            <label className="inline-flex cursor-pointer items-center gap-[7px] text-[#686b62]">
              <input
                className="m-0 size-[13px] accent-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#81927e]"
                type="checkbox"
                name="remember"
              />
              <span>Remember me</span>
            </label>
            <button
              className="cursor-pointer border-0 bg-transparent p-0 text-[10px] font-semibold text-green hover:underline hover:underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#81927e]"
              type="button"
            >
              Forgot password?
            </button>
          </div>
        )}

        <button
          className={`mt-[3px] flex h-[46px] w-full cursor-pointer items-center justify-between rounded-[4px] border-0 px-[15px] text-[11px] font-semibold text-white transition duration-150 hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#81927e] ${
            isAdmin
              ? "bg-[#343d37] hover:bg-[#252e28]"
              : "bg-green hover:bg-[#294a36]"
          }`}
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Signing in..." : config.action}
          <span className="text-[15px] font-normal" aria-hidden="true">
            ↗
          </span>
        </button>
      </form>

      {status && (
        <div
          className={`mt-4 rounded-sm px-3 py-2 text-xs ${
            status.type === "error"
              ? "bg-red-50 text-red-800"
              : "bg-green-50 text-green-900"
          }`}
          role={status.type === "error" ? "alert" : "status"}
        >
          <p className="m-0">{status.message}</p>
          {status.action && (
            <Link
              className="mt-2 inline-block font-semibold underline underline-offset-2"
              to={status.action.to}
            >
              {status.action.label}
            </Link>
          )}
        </div>
      )}

      {config.footnote && (
        <p className="mt-[14px] text-[9px] leading-[1.6] text-[#92938b]">
          {config.footnote}
        </p>
      )}

      {config.switchTo ? (
        <p className="mt-[21px] text-center text-[10px] text-[#85877d]">
          {config.switchText}{" "}
          <Link className="ml-[3px] font-semibold text-green no-underline hover:underline hover:underline-offset-[3px]" to={config.switchTo}>
            {config.switchLabel}
          </Link>
        </p>
      ) : (
        <p className="mt-[21px] text-center text-[10px] text-[#85877d]">
          {config.switchText}
        </p>
      )}
    </>
  );
}

export default AuthForm;
