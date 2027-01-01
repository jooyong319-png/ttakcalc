import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// 두 HTML은 앱과 함께 생성한 원문을 사용한다. 언어 전환은 스크립트 없이 동작한다.
export async function policyResponse(language: 'ko' | 'en') {
  const korean = language === 'ko';
  const dir = join(process.cwd(), 'app/ddik-alarm/privacy');
  const html = await readFile(join(dir, korean ? 'policy.html' : 'policy.en.html'), 'utf8');
  const languageNav = `<nav aria-label="${korean ? '언어 선택' : 'Language'}">
    <a lang="ko" hreflang="ko" href="/ddik-alarm/privacy"${korean ? ' aria-current="page"' : ''}>한국어</a>
    <a lang="en" hreflang="en" href="/ddik-alarm/privacy/en"${korean ? '' : ' aria-current="page"'}>English</a>
  </nav>`;
  const style = `nav{display:flex;gap:4px;float:right;margin:0 0 12px 12px;border-radius:24px;background:#e6ede6;padding:3px}
    nav a{padding:8px 15px;text-decoration:none;font-size:14px;font-weight:600;border-radius:22px}
    nav a:hover{text-decoration:underline}nav a[aria-current]{background:#24644c;color:white}
    nav a:focus-visible{outline:3px solid #cb7900;outline-offset:2px}
    @media(max-width:640px){nav{float:none;margin:0 0 18px auto;width:fit-content}}`;
  const page = html.replace('</style>', style + '</style>').replace('<main>', '<main>' + languageNav);
  return new Response(page, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Language': language,
      'X-Robots-Tag': 'noindex',
    },
  });
}
