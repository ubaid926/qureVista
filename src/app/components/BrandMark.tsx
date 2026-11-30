interface BrandMarkProps {
  darkText?: boolean;
  className?: string;
}

export default function BrandMark({
  darkText = false,
  className = "w-10 h-10",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Q ring */}
      <circle
        cx="27"
        cy="27"
        r="17"
        stroke={darkText ? "#081437" : "#ffffff"}
        strokeWidth="6.5"
      />
      {/* V overlapping bottom-right */}
      <path
        d="M27 31L38.5 52L54 27"
        stroke="#4f8ef7"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
