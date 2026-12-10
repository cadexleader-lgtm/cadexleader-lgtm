// Flammbois mark: an ochre flame above two crossed logs, on forest green.

export function LogoMark({ className = "h-9 w-9", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const bg = tone === "dark" ? "#1F3B2D" : "#F7F4EC";
  const ring = tone === "dark" ? "#F7F4EC" : "#1F3B2D";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill={bg}/>
      <g fill="none" stroke={ring} strokeWidth="1.8" strokeLinecap="round">
      <path d="M10.5 31.5 29.5 24.5"/><path d="M10.5 24.5 29.5 31.5"/>
      </g>
      <circle cx="10.5" cy="31.5" r="2.2" fill="#C8892B"/><circle cx="29.5" cy="31.5" r="2.2" fill="#C8892B"/>
      <path d="M20 5.5c3.4 3.9 6.4 6.8 6.4 11.1a6.4 6.4 0 0 1-12.8 0c0-2.4 1.2-4.2 2.6-5.8.2 1.8 1.1 3.1 2.4 3.5-.8-3.2.2-6 1.4-8.8Z" fill="#C8892B"/>
      <path d="M20 13.2c1.3 1.6 2.6 2.8 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.2.7-2.1 1.4-2.9.1.7.5 1.2 1 1.4-.2-1.1.1-2.1.2-3.1Z" fill={ring}/>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark tone={tone} />
      <span
        className={`font-logo text-[1.6rem] leading-none tracking-tight ${tone === "dark" ? "text-forest" : "text-cream"}`}
      >
        Flammbois
      </span>
    </span>
  );
}
