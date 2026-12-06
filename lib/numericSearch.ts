import { NUMERIC_ROUTES, type NumericRoute } from './search';

export interface NumericHit { kind: 'num'; route: NumericRoute; value: number; href: string; approximate: boolean }

/** 연봉은 원 단위 입력을 그대로 전달한다. 정적 페이지의 근사값은 별도로 알린다. */
export function searchNumeric(q: string): NumericHit[] {
  const compact = q.replace(/[,\s]/g, '').toLowerCase();
  const match = compact.match(/^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/);
  if (!match) return [];
  const [, prefix, digits, suffix] = match;
  const n = Number(digits);
  if (!Number.isFinite(n) || n <= 0) return [];
  const out: NumericHit[] = [];
  for (const route of NUMERIC_ROUTES) {
    if (route.base === '/salary' && (prefix === '' || prefix === '연봉') && ['', '만', '만원', '원'].includes(suffix)) {
      const annual = suffix === '원' ? n : n * 10000;
      if (!Number.isSafeInteger(annual)) continue;
      out.push({ kind: 'num', route, value: annual / 10000, href: `/calc/salary?annual=${annual}`, approximate: false });
      continue;
    }
    const text = `${prefix}${suffix}`;
    if (text && !`${route.label}${route.unit}`.replace(/\s/g, '').toLowerCase().includes(text)) continue;
    if (n < route.min || n > route.max) continue;
    const snapped = route.min + Math.round((n - route.min) / route.step) * route.step;
    if (snapped < route.min || snapped > route.max) continue;
    out.push({ kind: 'num', route, value: snapped, href: `${route.base}/${snapped}`, approximate: snapped !== n });
  }
  return out;
}
