// components/Card.tsx
'use client';
import Link from 'next/link';
import { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  href: string;
  title: string;
  description: string;
  icon?: ReactNode;
}

export default function Card({ href, title, description, icon }: CardProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'group flex flex-col rounded-xl bg-surface p-6 text-center transition-all hover:scale-[1.02] hover:bg-primary/10',
        'border border-gray-700'
      )}
    >
      {icon && <div className="flex items-center justify-center mb-3 text-4xl text-primary group-hover:text-primary/80">{icon}</div>}
      <h2 className="text-xl font-semibold mb-2 text-white group-hover:text-primary">{title}</h2>
      <p className="text-gray-300 text-sm">{description}</p>
    </Link>
  );
}
