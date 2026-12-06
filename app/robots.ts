import type { MetadataRoute } from 'next';

/**
 * 2026-09-07 비용 절감을 위해 도입한 크롤러 제한.
 * 2026-12-07: 검색/사용자 요청용 OAI-SearchBot·ChatGPT-User·PerplexityBot은
 * 학습용 GPTBot과 분리해 허용한다. Googlebot·Bingbot·Yeti도 * 규칙을 따른다.
 * 그 밖의 기존 제한은 유지한다. 허용이 색인이나 AI 인용을 보장하지는 않는다.
 */
/** 기존 비용 정책으로 제한하는 크롤러(학습·수집 등). 검색 봇과 혼동하지 말 것. */
const AI_CRAWLERS = [
  // OAI-SearchBot·ChatGPT-User·PerplexityBot은 검색/사용자 요청용이므로 * 규칙으로 허용.
  'GPTBot',
  'ClaudeBot', 'anthropic-ai', 'Claude-Web',
  'Google-Extended',          // Gemini 학습용. 검색(Googlebot)과 다른 봇이다.
  'Applebot-Extended',        // 같은 이유. 검색용 Applebot은 막지 않는다.
  'CCBot', 'Bytespider', 'Amazonbot',
  'Meta-ExternalAgent', 'FacebookBot', 'cohere-ai', 'Diffbot',
  'ImagesiftBot', 'Omgilibot', 'Timpibot', 'YouBot',
];

/** 경쟁사 분석용 SEO 도구. 우리 검색 순위에 아무 영향이 없다. */
const SEO_TOOLS = [
  'AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'DataForSeoBot',
  'BLEXBot', 'Barkrowler', 'ZoominfoBot', 'Seekport Crawler', 'serpstatbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /_next/의 JS·CSS도 허용해야 검색엔진이 계산기와 화면을 렌더링할 수 있다.
      },
      { userAgent: AI_CRAWLERS, disallow: '/' },
      { userAgent: SEO_TOOLS, disallow: '/' },
    ],
    sitemap: 'https://ttakcalc.com/sitemap.xml',
    host: 'https://ttakcalc.com',
  };
}
