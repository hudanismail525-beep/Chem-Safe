/**
 * Memecah teks instruksi keselamatan / P3K menjadi daftar poin yang mudah dibaca.
 * Mendukung input string maupun string[] (kompatibel dengan cache IndexedDB lama).
 */
export function toBulletPoints(input: string | string[] | undefined | null): string[] {
  if (!input) return [];
  if (Array.isArray(input)) {
    return input.flatMap((item) => splitTextToPoints(item)).filter(Boolean);
  }
  return splitTextToPoints(input);
}

function splitTextToPoints(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  // Jika sudah dipisahkan oleh baris baru
  if (trimmed.includes('\n')) {
    return trimmed
      .split('\n')
      .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);
  }

  // Pecah apabila ada penanda [GHSxx] di awal kalimat
  const ghsChunks = trimmed
    .split(/(?=\[(?:GHS\d{2}|Non-GHS)\])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const results: string[] = [];

  for (const chunk of ghsChunks) {
    // Lindungi singkatan seperti "min.", "maks.", "mis.", "dll." agar tidak terpecah sebagai akhir kalimat
    const protectedText = chunk
      .replace(/\b(min|maks|mis|dst|dll|dsb|no|hal|dr)\./gi, '$1__DOT__')
      .replace(/(\d+)\.(\d+)/g, '$1__DOT__$2');

    const sentences = protectedText
      .split(/(?<=[.!?])\s+(?=[A-Z0-9[(])/)
      .map((s) => s.replace(/__DOT__/g, '.').trim())
      .filter(Boolean);

    // Jika hanya satu kalimat panjang dengan pemisah titik koma (;)
    for (const s of sentences) {
      if (s.includes(';') && s.length > 90) {
        const subParts = s
          .split(';')
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => (/[.!?]$/.test(p) ? p : `${p}.`));
        results.push(...subParts);
      } else {
        results.push(s);
      }
    }
  }

  return results;
}
