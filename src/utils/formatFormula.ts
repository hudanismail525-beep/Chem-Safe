const SUBSCRIPT_DIGITS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
};

const REVERSE_SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '⁺': '+',
  '⁻': '-',
};

export interface FormulaSegment {
  type: 'text' | 'sub' | 'sup';
  value: string;
}

/**
 * Memecah string rumus kimia menjadi segmen teks biasa, indeks subscript (bawah kanan),
 * dan muatan ion superscript (atas kanan). Angka koefisien hidrat setelah tanda titik tengah (·)
 * tetap ditulis normal (bukan subscript).
 */
export function parseChemicalFormulaSegments(formula: string): FormulaSegment[] {
  if (!formula) return [];

  const segments: FormulaSegment[] = [];
  const tokenRegex = /([A-Za-z)\]])(\d+)|(\])([+-])/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(formula)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        value: formula.slice(lastIndex, match.index),
      });
    }

    if (match[1] && match[2]) {
      // Simbol unsur atau tanda kurung tutup diikuti angka indeks subscript
      segments.push({ type: 'text', value: match[1] });
      segments.push({ type: 'sub', value: match[2] });
    } else if (match[3] && match[4]) {
      // Kurung siku tutup diikuti muatan ion (+ / -)
      segments.push({ type: 'text', value: match[3] });
      segments.push({ type: 'sup', value: match[4] });
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < formula.length) {
    segments.push({
      type: 'text',
      value: formula.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Mengonversi rumus kimia ke teks Unicode dengan angka indeks subscript
 * untuk kebutuhan ekspor PNG QR Code, salin teks, atau label non-HTML.
 */
export function formatFormulaToUnicode(formula: string): string {
  return parseChemicalFormulaSegments(formula)
    .map((seg) => {
      if (seg.type === 'sub') {
        return seg.value
          .split('')
          .map((ch) => SUBSCRIPT_DIGITS[ch] ?? ch)
          .join('');
      }
      if (seg.type === 'sup') {
        return seg.value === '+' ? '⁺' : seg.value === '-' ? '⁻' : seg.value;
      }
      return seg.value;
    })
    .join('');
}

/**
 * Menormalkan teks pencarian agar mengetik "H2SO4" tetap cocok dengan "H₂SO₄".
 */
export function normalizeChemicalSearch(text: string): string {
  return text
    .replace(/[₀₁₂₃₄₅₆₇₈₉⁺⁻]/g, (ch) => REVERSE_SUBSCRIPT_MAP[ch] ?? ch)
    .toLowerCase();
}
