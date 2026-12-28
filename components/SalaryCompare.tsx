'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createSalaryCompareTracker } from '@/lib/analytics';
import { calcSalary, type SalaryInput } from '@/lib/calc/salary';
import { won } from '@/lib/format';
import { AmountInput } from './AmountInput';
import s from './SalaryCompare.module.css';

type Props = Omit<SalaryInput, 'annualSalary'> & { target: number; net: number };

export function SalaryCompare({ target, net, ...conditions }: Props) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [track] = useState(createSalaryCompareTracker);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    const el = button.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (!document.hidden && entries.some(e => e.intersectionRatio >= 0.5)) {
        track('view');
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    function watch() {
      observer.disconnect();
      if (!document.hidden && button.current) observer.observe(button.current);
    }
    watch();
    document.addEventListener('visibilitychange', watch);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', watch);
    };
  }, [track]);

  const before = current > 0 ? calcSalary({ ...conditions, annualSalary: current * 10000 }).monthlyNet : null;
  const diff = net - (before ?? 0);
  return (
    <div className={s.wrap}>
      <button type="button" ref={button} className={s.cta} aria-expanded={open} aria-controls={id}
        onClick={() => {
          if (!open) track('click');
          setOpen(!open);
        }}>
        {open ? '연봉 비교 접기' : '이직 전후 연봉 비교하기'}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div id={id} hidden={!open} className={s.panel}>
        <p>위에서 계산한 세전 연봉 <strong>{won(target)}원</strong>으로 이직하면 매달 얼마나 달라질까요?</p>
        <label>현재 세전 연봉
          <AmountInput value={current} onChange={setCurrent} unit="만원" step={100} max={100000} ariaLabel="현재 세전 연봉 (만원)" />
        </label>
        <div aria-live="polite" aria-atomic="true">
          {before !== null && <>
            <p>월 실수령액 {won(before)}원 → {won(net)}원</p>
            <strong>{diff === 0 ? '월 실수령액이 같아요.' : `매달 ${won(Math.abs(diff))}원 ${diff > 0 ? '늘어요' : '줄어요'}.`}</strong>
          </>}
        </div>
        <small>위와 같은 공제 조건으로 계산한 예상액이에요. 입력한 연봉은 이 기기에서만 계산해요.</small>
      </div>
    </div>
  );
}
