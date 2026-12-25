import type { SVGProps } from 'react';

type SocialName = 'linkedin' | 'github' | 'dribbble' | 'instagram';

export function SocialIcon({ name, ...props }: { name: SocialName } & SVGProps<SVGSVGElement>) {
  const shared = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    'aria-hidden': true,
    ...props,
  } as const;

  switch (name) {
    case 'linkedin':
      return (
        <svg fill="none" {...shared}>
          <rect x="3" y="3" width="18" height="18" rx="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M7.6 10.2v6.2M7.6 7.3v.2M11.2 16.4v-6.2m0 2.9c0-1.6 1.1-2.8 2.7-2.8 1.5 0 2.5 1 2.5 2.8v3.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg fill="currentColor" {...shared}>
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'dribbble':
      return (
        <svg fill="none" {...shared}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.2 5.8c3.5 4 8 5.7 13.7 5.2M3.5 13.3c5.2-1.5 10.4-.2 14.6 3.7M9.2 3.4c3.4 3.6 5.5 8.1 6.3 13.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg fill="none" {...shared}>
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}
