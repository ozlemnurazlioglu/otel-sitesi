export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M11 13l9 14 9-14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="1.6" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="display text-[18px] md:text-[20px] tracking-tight">
          Viva <span className="display-italic">Rooms</span>
        </span>
        <span className="text-[9px] md:text-[10px] uppercase tracking-[0.32em] text-espresso/60 mt-1">
          Kadıköy · Istanbul
        </span>
      </span>
    </span>
  );
}
