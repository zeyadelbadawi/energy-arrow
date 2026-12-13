type P = { className?: string; title?: string };

/** Points toward reading direction (inline-end); mirrored in RTL by `.arrow-i`. */
export function ArrowIcon({ className = "arrow-i" }: P) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function DownloadIcon({ className = "size-4" }: P) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function PhoneIcon({ className = "size-4" }: P) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6.6 2.8 8.3 6.6 6.6 8.2c.9 2 2.6 3.7 4.6 4.6l1.6-1.7 3.8 1.7-.6 3.2c-.1.6-.6 1-1.2 1C8.3 17 3 11.7 2.9 5.2c0-.6.4-1.1 1-1.2l2.7-1.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function MailIcon({ className = "size-4" }: P) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M2.5 4.5h15v11h-15zM3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function NorthArrow({ className = "size-12" }: P) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="26" r="15" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 9 30 32 24 28 18 32Z" fill="currentColor" />
      <text x="24" y="7" textAnchor="middle" fontSize="7" fill="currentColor" fontWeight="600">N</text>
    </svg>
  );
}
