import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Google Play에서 연결하는 앱 방침은 사이트 레이아웃과 광고·분석 스크립트 없이 제공한다.
export const dynamic = 'force-static';

export async function GET() {
  const html = await readFile(join(process.cwd(), 'app/ddik-alarm/privacy/policy.html'), 'utf8');
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  });
}
