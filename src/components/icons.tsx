import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconHands(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M14 22c-1.5-3-3-5-3-8a3 3 0 0 1 6 0v6" />
      <path d="M17 20V9a3 3 0 0 1 6 0v11" />
      <path d="M23 19V7a3 3 0 0 1 6 0v13" />
      <path d="M29 20v-6a3 3 0 0 1 6 0c0 6-1 9-3 13-2.5 5-4 8-11 8-6 0-9-3-10-7l-3-9c-.6-2 .5-4 2.3-4.4 1.6-.4 3 .5 3.5 2L16 22" />
    </svg>
  );
}

export function IconScrub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <circle cx="24" cy="16" r="6" />
      <path d="M11 40c0-8 6-14 13-14s13 6 13 14" />
      <path d="M8 26c3-1 5-1 8 0M32 26c3-1 5-1 8 0M6 33c3-1 5-1 8 0M34 33c3-1 5-1 8 0" />
    </svg>
  );
}

export function IconStone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <ellipse cx="24" cy="34" rx="15" ry="6" />
      <ellipse cx="24" cy="22" rx="10.5" ry="4.5" />
      <ellipse cx="24" cy="12" rx="6.5" ry="3" />
    </svg>
  );
}

export function IconBody(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <circle cx="24" cy="9" r="4" />
      <path d="M14 40c0-9 2-14 3-17 1-3 3-4 7-4s6 1 7 4c1 3 3 8 3 17" />
      <path d="M18 22c-1 4-2 6-5 8M30 22c1 4 2 6 5 8" />
    </svg>
  );
}

export function IconPetal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M24 8c7 4 12 11 12 18a12 12 0 0 1-24 0c0-7 5-14 12-18Z" />
      <path d="M24 15v25" />
    </svg>
  );
}

export function IconContour(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M10 24c0-8 6-15 14-15 5 0 8 3 8 3M38 24c0 8-6 15-14 15-5 0-8-3-8-3" />
      <path d="M32 9l0 6 6 0M16 39l0-6-6 0" />
    </svg>
  );
}

export function IconBloom(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <circle cx="24" cy="24" r="4" />
      <path d="M24 20c0-5 2-9 2-9M24 28c0 5 2 9 2 9M20 24c-5 0-9-2-9-2M28 24c5 0 9-2 9-2M21 21c-3-4-3-9-3-9M27 27c3 4 3 9 3 9M21 27c-3 4-3 9-3 9M27 21c3-4 3-9 3-9" />
    </svg>
  );
}

export function IconPlus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <circle cx="24" cy="24" r="16" />
      <path d="M24 17v14M17 24h14" />
    </svg>
  );
}

export function IconPin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <path d="M12 21s7-6.6 7-12a7 7 0 1 0-14 0c0 5.4 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.6" />
    </svg>
  );
}

export function IconPhone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2C10.5 20 4 13.5 4 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function IconMail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconClock(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconInstagram(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconWhatsapp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...props}>
      <path d="M6 20.4 7.1 16.6A8 8 0 1 1 10.4 19L6 20.4Z" />
      <path d="M9 10.2c0 3 2.8 5.8 5.8 5.8.7 0 1-.5.9-1.1l-.3-1.3a.9.9 0 0 0-.9-.7l-1.2.2a5 5 0 0 1-2.4-2.4l.2-1.2a.9.9 0 0 0-.7-.9L9.1 8.3c-.6-.1-1.1.2-1.1.9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
