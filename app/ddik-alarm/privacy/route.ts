import { policyResponse } from './policy';

// Google Play에서 연결하는 앱 방침은 사이트 레이아웃과 광고·분석 스크립트 없이 제공한다.
export const dynamic = 'force-static';

export function GET() {
  return policyResponse('ko');
}
