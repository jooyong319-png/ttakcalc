const paths: Record<string, string> = {
  '₩': 'M3 5l4 14 5-14 5 14 4-14M2 10h20M2 14h20',
  '☰': 'M3 4h18v16H3zM3 9h18M3 15h18M10 9v11',
  '⇄': 'M3 8h18l-4-4M21 16H3l4 4',
  '↺': 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  '%': 'M5 19L19 5M9 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  '⚖': 'M12 3v18m-5 0h10M4 6h16M5 6l-3 8q3 4 6 0zM19 6l-3 8q3 4 6 0z',
  '◷': 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  '⌂': 'M2 11l10-8 10 8M5 9v12h5v-7h4v7h5V9',
  '↗': 'M3 18l6-7 4 3 8-10M15 4h6v6',
  '±': 'M5 9h14M12 2v14M5 21h14',
  '⌕': 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  '+': 'M4 12h16M12 4v16',
  '◈': 'M3 16V11l3-6h12l3 6v5H3M3 11h18M6 16v3M18 16v3M6 13h1m10 0h1',
  '▦': 'M5 2h14v20H5zM8 6h8M8 11h1m3 0h1m3 0h.1M8 16h1m3 0h1m3 0h.1',
};
const aliases: Record<string, string> = {
  '％': '%', '◑': '◷', '◴': '◷', '⇆': '⇄', '⇌': '⇄', '◐': '◈',
  '↑': '↗', '⇱': '↗', '▤': '☰', '⊕': '+', '⊡': '⌂',
};

export function CalcIcon({ icon }: { icon: string }) {
  return (
    <svg width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" aria-hidden="true"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[aliases[icon] ?? icon] ?? paths['▦']} />
    </svg>
  );
}
