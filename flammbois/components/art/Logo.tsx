// Flammbois logo, designed in Canva: a green flame holding a leaf, with the
// "Flammbois" wordmark. Image files live in public/brand/ (transparent PNG,
// a green version for light backgrounds and a cream one for dark backgrounds).

/* eslint-disable @next/next/no-img-element */

export function LogoMark({ className = "h-9 w-9", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <img
      src={tone === "dark" ? "/brand/flammbois-mark.png" : "/brand/flammbois-mark-light.png"}
      alt=""
      width={150}
      height={256}
      className={`object-contain ${className}`}
      aria-hidden="true"
    />
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={tone === "dark" ? "/brand/flammbois-lockup.png" : "/brand/flammbois-lockup-light.png"}
      alt="Flammbois"
      width={784}
      height={240}
      className={`block h-10 w-auto ${className}`}
    />
  );
}
