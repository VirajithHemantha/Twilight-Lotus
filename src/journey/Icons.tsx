import type { ProgrammeIcon } from './config';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export function GoldIcon({ name, size = 30 }: { name: ProgrammeIcon | 'calendar' | 'pin' | 'note' | 'home' | 'list' | 'mail'; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 32 32', 'aria-hidden': true };
  switch (name) {
    case 'lantern':
      return (
        <svg {...p}>
          <path {...S} d="M16 3v3M12 6h8l1.5 3h-11zM11 9h10v14a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3zM9.5 26h13" />
          <path {...S} d="M16 13c-1.6 2-1.6 4 0 6 1.6-2 1.6-4 0-6z" />
        </svg>
      );
    case 'rings':
      return (
        <svg {...p}>
          <circle {...S} cx="12" cy="19" r="7" />
          <circle {...S} cx="20" cy="19" r="7" />
          <path {...S} d="M18 5l2 3 2-3M20 8v3" />
        </svg>
      );
    case 'glasses':
      return (
        <svg {...p}>
          <path {...S} d="M8 5h7l-.6 6a3 3 0 0 1-5.8 0zM11.5 14v11M8.5 25h6M17 5h7l-.6 6a3 3 0 0 1-5.8 0zM20.5 14v11M17.5 25h6" />
          <path {...S} d="M15 4l2-2" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...p}>
          <path {...S} d="M5 11h5l2-3h8l2 3h5v13H5z" />
          <circle {...S} cx="16" cy="17" r="4.5" />
          <circle cx="24" cy="14" r=".9" fill="currentColor" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...p}>
          <path {...S} d="M20 5a10 10 0 1 0 7 15A8.5 8.5 0 0 1 20 5z" />
          <path {...S} d="M8 6l.7 1.6L10.3 8l-1.6.7L8 10.3l-.7-1.6L5.7 8l1.6-.4zM25 25l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5z" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...p}>
          <rect {...S} x="5" y="7" width="22" height="20" rx="2.5" />
          <path {...S} d="M5 13h22M11 4v5M21 4v5" />
          <path {...S} d="M16 23.5s-4.5-2.7-4.5-5.4a2.3 2.3 0 0 1 4.5-.8 2.3 2.3 0 0 1 4.5.8c0 2.7-4.5 5.4-4.5 5.4z" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...p}>
          <path {...S} d="M16 28s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15z" />
          <circle {...S} cx="16" cy="13" r="3.2" />
        </svg>
      );
    case 'home':
      return (
        <svg {...p}>
          <path {...S} d="M5 15 16 6l11 9M8 13v13h6v-7h4v7h6V13" />
        </svg>
      );
    case 'list':
      return (
        <svg {...p}>
          <rect {...S} x="7" y="5" width="18" height="22" rx="2" />
          <path {...S} d="M11 11h10M11 16h10M11 21h6" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...p}>
          <rect {...S} x="4" y="8" width="24" height="17" rx="2" />
          <path {...S} d="m4.5 9 11.5 9 11.5-9M4.5 24.5l9-8M27.5 24.5l-9-8" />
        </svg>
      );
    case 'note':
      return (
        <svg {...p}>
          <path {...S} d="M12 23V7l13-3v16" />
          <circle {...S} cx="9" cy="23" r="3" />
          <circle {...S} cx="22" cy="20" r="3" />
        </svg>
      );
  }
}
