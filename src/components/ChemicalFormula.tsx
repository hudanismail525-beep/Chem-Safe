import React from 'react';
import { parseChemicalFormulaSegments } from '../utils/formatFormula';

interface ChemicalFormulaProps {
  formula: string;
  className?: string;
}

export const ChemicalFormula: React.FC<ChemicalFormulaProps> = ({
  formula,
  className = '',
}) => {
  const segments = parseChemicalFormulaSegments(formula);

  return (
    <span className={className}>
      {segments.map((seg, index) => {
        if (seg.type === 'sub') {
          return (
            <sub key={index} className="text-[0.72em] leading-none align-baseline relative top-[0.22em]">
              {seg.value}
            </sub>
          );
        }
        if (seg.type === 'sup') {
          return (
            <sup key={index} className="text-[0.72em] leading-none align-baseline relative -top-[0.35em]">
              {seg.value}
            </sup>
          );
        }
        return <React.Fragment key={index}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
