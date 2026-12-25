import type { SVGProps } from 'react';

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 1.8c.72 5.12 3.7 8.46 8.8 10.2-5.1 1.74-8.08 5.08-8.8 10.2-.72-5.12-3.7-8.46-8.8-10.2 5.1-1.74 8.08-5.08 8.8-10.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
