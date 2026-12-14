import { PHARMACY_INFO } from "@/data/pharmacy";

interface InstagramButtonProps {
  label?: string;
  className?: string;
}

export function InstagramButton({
  label = "Instagram",
  className = "",
}: InstagramButtonProps) {
  return (
    <a
      href={PHARMACY_INFO.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
