import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchNumeric } from '../lib/numericSearch';
const salary = (q: string) => searchNumeric(q).find(h => h.route.base === '/salary');
test('금액 검색 — 만원·원·쉼표·소수 입력을 원 단위로 보존', () => {
  for (const q of ['연봉 5050', '연봉 5,050만원', '5050만원', '연봉 50500000원']) assert.equal(salary(q)?.href, '/calc/salary?annual=50500000');
  assert.equal(salary('연봉 5050.5')?.href, '/calc/salary?annual=50505000');
  assert.equal(salary('연봉 15000')?.href, '/calc/salary?annual=150000000');
});
test('금액 검색 — 잘못된 값·여러 숫자를 임의로 잘라 해석하지 않음', () => {
  for (const q of ['연봉 -5050', '연봉 0', '연봉 5000~6000', '연봉 5000.5.5', '연봉 0.5원']) assert.equal(salary(q), undefined);
});
test('금액 검색 — 다른 계산기 근사값을 명시하고 정확 값은 구분', () => {
  assert.equal(searchNumeric('증여 5050')[0]?.approximate, true);
  assert.equal(searchNumeric('증여 5000')[0]?.approximate, false);
});

test('금액 검색 — 기존 공백 포함 검색 및 원 단위 정밀도 유지', () => {
  assert.equal(searchNumeric('월 실수령 300')[0]?.route.base, '/net-salary');
  assert.equal(salary('연봉 50500001원')?.value, 5050.0001);
});
