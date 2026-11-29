import React from 'react';
import { toBulletPoints } from '../utils/formatBullets';

interface BulletListProps {
  items: string | string[] | undefined | null;
  className?: string;
  itemClassName?: string;
}

export const BulletList: React.FC<BulletListProps> = ({
  items,
  className = 'mt-2 space-y-1.5 text-sm leading-relaxed text-slate-800 list-disc pl-5',
  itemClassName = '',
}) => {
  const points = toBulletPoints(items);

  if (points.length === 0) {
    return <p className="mt-1.5 text-sm text-slate-500">Data belum tersedia.</p>;
  }

  return (
    <ul className={className}>
      {points.map((point, index) => (
        <li key={index} className={itemClassName}>
          {point}
        </li>
      ))}
    </ul>
  );
};
