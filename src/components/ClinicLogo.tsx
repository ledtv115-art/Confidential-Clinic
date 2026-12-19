import React from "react";

interface ClinicLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function ClinicLogo({
  variant = "dark",
  className = "",
}: ClinicLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 ${
          isLight
            ? "bg-white/12 text-white ring-1 ring-white/20"
            : "bg-mint text-teal-primary ring-1 ring-teal-primary/15"
        }`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.6 3.5C5.2 3.5 3.5 5.45 3.5 8.1C3.5 11.1 5.05 13.7 6.1 17.5C6.48 18.9 7.1 20.5 8.1 20.5C9.05 20.5 9.35 18.95 9.85 16.95C10.22 15.48 11.02 14.7 12 14.7C12.98 14.7 13.78 15.48 14.15 16.95C14.65 18.95 14.95 20.5 15.9 20.5C16.9 20.5 17.52 18.9 17.9 17.5C18.95 13.7 20.5 11.1 20.5 8.1C20.5 5.45 18.8 3.5 16.4 3.5C14.82 3.5 13.68 4.22 12 4.95C10.32 4.22 9.18 3.5 7.6 3.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.8C10.7 7.8 9.7 8.48 9.1 9.45"
            stroke={isLight ? "#7CE0D3" : "#087E83"}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.08rem] font-bold tracking-[-0.02em] ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          Confidential Clinic
        </span>
        <span
          className={`mt-1 font-highlight text-[0.68rem] font-medium uppercase tracking-[0.14em] ${
            isLight ? "text-mint/80" : "text-teal-primary"
          }`}
        >
          Child &amp; Dental Care
        </span>
      </span>
    </span>
  );
}
