export default function Logo({ className = "", showWordmark = true, inverted = false }) {
  const textColor = inverted ? "text-white" : "text-slate-950";
  const subTextColor = inverted ? "text-slate-300" : "text-slate-500";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        className="size-11 shrink-0"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="BetterPay logo"
      >
        <rect width="64" height="64" rx="20" fill="#07140F" />
        <path
          d="M18 38.5C18 27.73 26.73 19 37.5 19H46L40.5 27.2H37.5C31.26 27.2 26.2 32.26 26.2 38.5V45H18V38.5Z"
          fill="#34D399"
        />
        <path
          d="M17 19H35.4C41.25 19 46 23.75 46 29.6C46 35.45 41.25 40.2 35.4 40.2H25.6V32.2H35.4C36.83 32.2 38 31.03 38 29.6C38 28.17 36.83 27 35.4 27H17V19Z"
          fill="white"
        />
        <path
          d="M40.9 38.6L48 38.6L42.15 47H27.8L33.42 38.6H40.9Z"
          fill="#60A5FA"
        />
      </svg>

      {showWordmark && (
        <span>
          <span className={`block text-sm font-black tracking-tight ${textColor}`}>
            BetterPay
          </span>
          <span className={`block text-xs font-bold ${subTextColor}`}>
            Payment optimizer
          </span>
        </span>
      )}
    </div>
  );
}
