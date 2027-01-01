import test from 'node:test';
import assert from 'node:assert/strict';
import { getRates, getPayrollRates, latestPayrollYear, latestYear } from '../lib/rates';
import { calcSalary } from '../lib/calc/salary';
import { calcEmployerCost, calcReverseSalary } from '../lib/calc/compare';
import { calcHolidayPay, calcUnemployment } from '../lib/calc/labor';
import { yearDiffs } from '../lib/diff';

test('2027 급여 기준과 일반 제도 기준을 분리한다', () => {
  assert.equal(latestPayrollYear(), '2027');
  assert.equal(latestYear(), '2026');
  assert.throws(() => getRates('2027'));
  assert.equal(getPayrollRates('2027').minimumWage.hourly * 209, 2236300);
  assert.equal(calcHolidayPay(10700, 40, '2027').weeklyHolidayPay, 85600);
  assert.equal(calcHolidayPay(10320, 40, '2027').belowMinimum, true);
  assert.equal(calcHolidayPay(10320, 40, '2026').belowMinimum, false);
  assert.ok(yearDiffs()[0].changes.some(c => c.key === 'unemploymentMin'));
});

test('2027 과세 월급 300만원 보험료와 연봉 역산', () => {
  const input = { year: '2027', monthlyNonTaxable: 0, dependents: 1, childrenUnder20: 0 };
  const salary = calcSalary({ ...input, annualSalary: 36000000 });
  const employer = calcEmployerCost({ ...input, monthlySalary: 3000000, stabilityTierIndex: 0, accidentRatePercent: 0 });
  for (const items of [salary.deductions, employer.items]) {
    assert.deepEqual(items.slice(0, 4).map(d => d.amount), [150000, 107850, 14990, 30000]);
  }
  assert.equal(calcSalary({ ...input, annualSalary: 120000000 }).deductions[0].amount, 329500);
  assert.equal(calcSalary({ ...input, annualSalary: 2400000 }).deductions[0].amount, 20500);
  const reverse = calcReverseSalary({ ...input, targetNet: salary.monthlyNet });
  assert.equal(reverse.annualSalary, 36000000);
  assert.equal(reverse.actual.monthlyNet, salary.monthlyNet);
});

test('이직연도별 구직급여 상하한과 구간 내 일액', () => {
  for (const [year, lo, hi] of [['2026', 66048, 68100], ['2027', 68480, Math.floor(10700 * 8 * 1.374 * 0.6)]] as const) {
    const low = calcUnemployment(1500000, year, 3, false);
    const high = calcUnemployment(7000000, year, 3, false);
    assert.equal(low.dailyBenefit, lo);
    assert.equal(high.dailyBenefit, hi);
    assert.equal(high.total, hi * 180);
    assert.equal(high.boundsConflict, false);
  }
  assert.equal(calcUnemployment(3500000, '2027', 3, false).cappedBy, null);
});
