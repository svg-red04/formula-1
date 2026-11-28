'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const sections = [
  { href: '/dashboard/live-map', label: 'Live & Map' },
  { href: '/dashboard/past-races', label: 'Past Races' },
  { href: '/dashboard/drivers', label: 'Drivers & Standings' },
  { href: '/dashboard/prediction', label: 'AI Prediction' },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="bg-surface p-2 flex space-x-4">
      {sections.map((s) => (
        <Link
          key={s.href}
          href={s.href}
          className={clsx(
            'px-3 py-1 rounded',
            pathname?.startsWith(s.href)
              ? 'bg-primary text-black'
              : 'text-gray-300 hover:bg-gray-700'
          )}
        >
          {s.label}
        </Link>
      ))}
    </nav>
  );
}
