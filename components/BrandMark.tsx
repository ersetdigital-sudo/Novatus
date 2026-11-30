export default function BrandMark({
  size = 40,
  accent = "#C6F432",
  bg = "#14140F",
}: {
  size?: number;
  accent?: string;
  bg?: string;
}) {
  return (
    <svg
      className="shrink-0"
      style={{ width: size, height: size }}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={bg} />
      <path d="M21 47V30a11 11 0 0 1 22 0v3" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
      <circle cx="43" cy="45.5" r="4.6" fill={accent} />
    </svg>
  );
}