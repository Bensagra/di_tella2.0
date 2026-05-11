type IconProps = {
  className?: string;
};

const baseClass = "h-6 w-6";

function iconClassName(className?: string): string {
  return className ? `${baseClass} ${className}` : baseClass;
}

export function IconSource({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={iconClassName(className)}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c3.5 3.2 3.5 14.8 0 18" />
      <path d="M12 3c-3.5 3.2-3.5 14.8 0 18" />
    </svg>
  );
}

export function IconEvidence({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={iconClassName(className)}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 3h6l4 4v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M9.5 13.5l2 2 3.5-3.5" />
    </svg>
  );
}

export function IconTone({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={iconClassName(className)}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12c2.5-3 5.5-3 8 0s5.5 3 8 0" />
      <path d="M3 17c2.5-3 5.5-3 8 0s5.5 3 8 0" />
    </svg>
  );
}

export function IconVerify({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={iconClassName(className)}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 4v5c0 4.2-3 7.7-7 9-4-1.3-7-4.8-7-9V7l7-4z" />
      <path d="M9.5 12.5l2 2 3.5-3.5" />
    </svg>
  );
}

export function IconMedia({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={iconClassName(className)}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8" cy="10" r="1.6" />
      <path d="M21 16l-4-4-5 5-3-3-4 4" />
    </svg>
  );
}
