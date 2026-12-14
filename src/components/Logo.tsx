interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className = "", compact = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex flex-col leading-none">
        <div className="flex items-start gap-1">
          <span className="font-serif text-2xl font-medium tracking-tight text-foreground sm:text-[1.7rem]">
            del port
          </span>
          <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-0.5 h-5 w-5 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M15 3C15 2.44772 15.4477 2 16 2H18.5C19.0523 2 19.5 2.44772 19.5 3V10.5C19.5 12.9853 17.4853 15 15 15H7.5C6.94772 15 6.5 14.5523 6.5 14V11.5C6.5 10.9477 6.94772 10.5 7.5 10.5H13C14.1046 10.5 15 9.60457 15 8.5V3Z"
              fill="#0d8a72"
            />
            <path
              d="M27.5 12.5C28.0523 12.5 28.5 12.9477 28.5 13.5V16C28.5 16.5523 28.0523 17 27.5 17H22C20.8954 17 20 17.8954 20 19V25.5C20 26.0523 19.5523 26.5 19 26.5H16.5C15.9477 26.5 15.5 26.0523 15.5 25.5V18C15.5 14.9624 17.9624 12.5 21 12.5H27.5Z"
              fill="#00c896"
            />
          </svg>
        </div>
        {!compact && (
          <span className="-mt-0.5 self-start pl-[2.65rem] text-[0.7rem] font-medium tracking-wide text-foreground/85">
            farmàcia
          </span>
        )}
      </div>
    </div>
  );
}
