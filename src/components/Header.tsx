'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import type { ReactNode } from 'react';

type HeaderLink = {
  label: string;
  href: string;
};

type HeaderProps = {
  brandName?: string;
  githubUrl?: string;
  links?: HeaderLink[];
  actions?: ReactNode;
  className?: string;
};

const defaultLinks: HeaderLink[] = [
  { label: 'Dashboard', href: '#' },
  { label: 'Payments', href: '#' },
  { label: 'Docs', href: '#' },
];

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.59 2 12.253c0 4.529 2.865 8.371 6.839 9.727.5.094.683-.222.683-.494 0-.244-.009-.891-.014-1.749-2.782.619-3.369-1.375-3.369-1.375-.455-1.185-1.11-1.5-1.11-1.5-.908-.636.069-.623.069-.623 1.004.073 1.532 1.057 1.532 1.057.892 1.566 2.341 1.114 2.91.852.091-.662.349-1.114.635-1.37-2.221-.259-4.555-1.139-4.555-5.068 0-1.12.39-2.035 1.029-2.752-.103-.259-.446-1.302.098-2.714 0 0 .84-.276 2.75 1.051A9.404 9.404 0 0 1 12 6.949a9.4 9.4 0 0 1 2.504.345c1.909-1.327 2.747-1.051 2.747-1.051.546 1.412.203 2.455.1 2.714.64.717 1.028 1.632 1.028 2.752 0 3.939-2.337 4.806-4.566 5.06.359.317.679.943.679 1.9 0 1.371-.013 2.477-.013 2.814 0 .274.18.593.688.493C21.138 20.62 24 16.779 24 12.253 24 6.59 19.523 2 14 2h-2Z"
      />
    </svg>
  );
}

export default function Header({
  brandName = 'Dpay',
  githubUrl = 'https://github.com/Engineer-Taiwo',
  links = defaultLinks,
  actions,
  className = '',
}: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-amber-950/30 bg-black/95 text-white backdrop-blur ${className}`}
    >
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3" aria-label={`${brandName} home`}>
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-sm font-bold text-amber-950">
            {brandName.slice(0, 1)}
          </span>
          <span className="text-xl font-semibold tracking-normal text-white">
            {brandName}
          </span>
        </a>

        {links.length > 0 && (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-amber-50 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          {actions}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Engineer-Taiwo on GitHub"
            className="grid h-10 w-10 place-items-center rounded-md border border-white/20 text-amber-50 transition hover:bg-white/10 hover:text-white"
          >
            <GitHubIcon />
          </a>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
