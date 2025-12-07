export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Triangle icon */}
      <path
        d="M8 32L20 8L32 32H8Z"
        className="fill-current stroke-current"
        strokeWidth="2"
      />

      {/* Netrim text */}
      <text
        x="40"
        y="28"
        className="fill-current font-bold"
        style={{ fontSize: "20px", fontFamily: "Geist, sans-serif" }}
      >
        Netrim
      </text>
    </svg>
  );
}
