export function HeroArt() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="A notebook, a short musical phrase, and a small gear."
      className="h-auto w-full max-w-md justify-self-center"
    >
      <rect
        x="16"
        y="20"
        width="388"
        height="280"
        rx="28"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <rect
        x="48"
        y="56"
        width="150"
        height="196"
        rx="12"
        fill="var(--background)"
        stroke="var(--border)"
      />
      <path
        d="M72 92h102M72 116h86M72 140h94M72 164h70"
        stroke="var(--muted-foreground)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M78 196c18-16 28-16 46 0s28 16 46 0"
        fill="none"
        stroke="var(--warm)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M230 92h130M230 128h130M230 164h130"
        stroke="var(--primary)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="268" cy="110" r="7" fill="var(--warm)" />
      <path
        d="M286 104v28"
        stroke="var(--foreground)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="332" cy="146" r="7" fill="var(--primary)" />
      <path
        d="M314 152v28"
        stroke="var(--foreground)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(292 196)" fill="none" stroke="var(--warm)" strokeWidth="3">
        <circle cx="36" cy="36" r="16" />
        <path
          d="M36 8v8M36 56v8M8 36h8M56 36h8M16 16l6 6M50 50l6 6M16 56l6-6M50 16l6 6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
