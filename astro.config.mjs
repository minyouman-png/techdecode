import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCjkFriendly from 'remark-cjk-friendly';
import fs from 'node:fs';

// ★2026-08-28: 사이트맵에 **글의 발행일(`lastmod`)** 을 붙인다.
//
// ⚠️왜 필요한가 — 그전까지 206개 URL 전부에 `lastmod` 가 없었다. 그러면 구글은 **무엇이
//   새로 올라왔고 무엇이 그대로인지 구분할 수 없어** 전체를 같은 우선순위로 훑는다.
//   글을 꾸준히 올리는 사이트에서 재크롤이 느려지는 직접적인 원인이다.
//
// ⚠️★**글에만 붙인다.** '전 페이지 = 빌드 시각'으로 뭉뚱그리는 흔한 방식은 매 배포마다
//   206개가 전부 '오늘 바뀜'이 되는 거짓말이라, 구글이 신뢰하지 않거나 아예 무시한다.
//   실제 날짜를 아는 것은 글뿐이므로 글만 정직하게 채우고 나머지는 비운다.
//
// ⚠️**날짜만 쓰고 시각은 버린다**(`YYYY-MM-DD`). frontmatter 의 `date: ...T10:00:00` 은
//   타임존이 없어서 YAML 파서가 UTC 로 읽는데(글 표시 날짜가 하루 밀렸던 그 버그),
//   `lastmod` 에까지 그 함정을 끌고 들어갈 이유가 없다. 날짜만으로도 W3C 형식에 맞는다.
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);

/** 번역 그룹 키(`key`) → 발행일 `YYYY-MM-DD`. 같은 키의 언어판 중 **가장 최근** 날짜를 쓴다. */
function blogDatesByKey() {
  const map = new Map();
  for (const name of fs.readdirSync(BLOG_DIR)) {
    if (!name.endsWith('.md')) continue;
    // frontmatter 만 보면 되므로 앞부분만 읽는다(본문은 수천 자다).
    const head = fs.readFileSync(new URL(name, BLOG_DIR), 'utf-8').slice(0, 1500);
    const key = head.match(/^key:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1];
    const date = head.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
    if (!key || !date) continue;
    const prev = map.get(key);
    if (!prev || date > prev) map.set(key, date);
  }
  return map;
}
const BLOG_DATES = blogDatesByKey();
const NEWEST_POST = [...BLOG_DATES.values()].sort().pop();

// 커스텀 도메인(menewsoft.com) 루트 서빙 + 5개 언어 i18n.
//
// ⚠️★2026-08-05: 기본 언어를 **한국어**로 바꿨다(`/` = 한국어 업체 디렉토리, 영어는 `/en/`).
//   대상 고객이 한국 소상공인이라 대표 주소가 영어면 안 된다. URL 이 대거 바뀌지만 전환 시점
//   트래픽이 하루 9명이라 잃을 색인 자산이 사실상 없었다(GoatCounter 실측).
export default defineConfig({
  site: 'https://menewsoft.com',
  // ★2026-12-07: 한·중·일 글에서 `**굵게**` 가 안 먹고 별표가 그대로 보이던 것(사이트 전체 355곳)을 고친다.
  //   CommonMark 는 닫는 ** 앞이 문장부호(」·）·" 등)이고 뒤에 바로 글자가 붙으면 굵게로 안 친다
  //   (띄어쓰기 없는 일본어·중국어, 조사 붙는 한국어에서 늘 걸림). remark-cjk-friendly 가 그 규칙을 CJK 에 맞게 푼다.
  markdown: { remarkPlugins: [remarkCjkFriendly] },
  i18n: {
    locales: ['ko', 'en', 'ja', 'es', 'zh'],
    defaultLocale: 'ko',
    routing: { prefixDefaultLocale: false },
  },
  // ⚠️`/apps/*`(브라우저 앱 실물)은 **사이트맵에 넣지 않는다.**
  // 예전엔 착지 페이지로 보고 customPages 에 넣었는데, 같은 검색어를 `/tools/<slug>/` 랜딩과
  // 다투는 카니벌라이제이션이 됐다(둘 다 각자 canonical). 색인은 랜딩이 담당하고
  // 앱 쪽은 `noindex,follow` 로 돌렸으므로, 사이트맵에 남겨두면 서치콘솔이
  // '제출된 URL 이 noindex 처리됨' 오류로 잡는다.
  // 기본 언어가 en→ko 로 바뀌면서 예전 한국어 주소(`/ko/...`)가 전부 루트로 이동했다.
  // 이미 공유된 링크(가게 페이지·블로그·서치콘솔 제출분)가 404 나지 않도록 리다이렉트를 남긴다.
  // ⚠️GitHub Pages 는 서버 리다이렉트가 없어서 Astro 가 meta refresh + canonical HTML 을 생성한다.
  redirects: {
    '/ko/': '/',
    '/ko/shops/': '/shops/',   // ⚠️2026-08-20: 홈이 아니라 가게 목록으로. 홈은 회사 소개가 됐다.
    '/ko/about/': '/about/',
    '/ko/contact/': '/contact/',
    '/ko/privacy/': '/privacy/',
    '/ko/games/': '/games/',
    '/ko/news/': '/news/',
    '/ko/blog/': '/blog/',
    '/ko/tools/': '/tools/',
    '/ko/glossary/': '/glossary/',
    '/ko/shops/[slug]': '/shops/[slug]',
    '/ko/games/[slug]': '/games/[slug]',
    '/ko/blog/[slug]': '/blog/[slug]',
    '/ko/tools/[slug]': '/tools/[slug]',
    '/ko/glossary/[slug]': '/glossary/[slug]',
    '/ko/category/[slug]': '/category/[slug]',
  },

  // ⚠️**noindex 인 페이지는 사이트맵에도 넣지 않는다.** 둘이 어긋나면 서치콘솔이
  //   '제출된 URL 이 noindex 처리됨' 오류로 잡는다(예전에 `/apps/*` 로 한 번 겪은 실수).
  //   그래서 아래 목록은 noindex 를 건 곳과 **정확히 같아야 한다.**
  //
  // ★2026-08-20: 블로그·용어사전·도구를 **다시 넣었다**(2026-08-05에 격리했던 것).
  //   사이트가 'AI로 여러 사업을 하는 곳'으로 넓어지면서 'AI 기술 소개'가 사업 한 축이 됐고,
  //   글이 색인되지 않으면 그 축은 검색에 존재하지 않는다. Header·Footer 링크 복귀,
  //   각 컴포넌트의 noindex 해제와 **세트**로 움직인 변경이다.
  //   ⚠️단, `/category/*` 는 계속 뺀다 — 글 목록을 다시 늘어놓기만 하는 얇은 페이지라
  //     같은 글이 여러 주소로 색인되는 쪽 손해가 더 크다.
  //
  //   ⚠️★2026-08-20(같은 날 보정): **일본어·중국어·스페인어 글은 다시 뺐다.** 글 176편 중
  //     140편이 기계번역 다국어판이라 그대로 색인시키면 '다국어 대량 자동생성'으로 도메인
  //     전체 평가가 깎인다. 원문인 한국어·영어 글만 색인한다. 페이지 쪽 `noindex, follow`
  //     (`src/i18n/ui.ts` 의 `noindexLangs`)와 **세트**다 — 한쪽만 고치면 서치콘솔이
  //     '제출된 URL 이 noindex 처리됨' 오류로 잡는다.
  //
  //   ⚠️★2026-08-20(정리): 색인 대상을 **페이지 종류별로** 정했다. 한 규칙으로 밀지 않는다 —
  //     종류마다 다국어가 말이 되는 정도가 다르기 때문이다(본문 실측: 용어사전 463자 ·
  //     도구 615자 · 게임 1,642자 · 가게 2,044자 · 글 3,957자).
  //       · 게임 · 도구 → **5개 언어 전부 유지.** 게임과 브라우저 도구는 국적이 없다.
  //         'free xlsx editor', 'ブラウザゲーム 無料' 는 어느 언어에서나 실제로 검색된다.
  //       · 글 · 가게 · 업체 소식 → **ko + en 만.** 원주의 동네 가게를 일본어로 찾는 사람은 없다.
  //       · 용어사전 → **언어 불문 전부 제외.** 'LLM 이란' 류 상투적 정의 21개 × 5언어 = 105장,
  //         본문 463자로는 이길 수 없고 사업 네 축 어디에도 속하지 않는다.
  //         (페이지 자체는 살아 있다 — 글에서 용어를 걸어 두는 참고용)
  //
  //   남는 제외 대상: `/category/*`(얇은 목록) · `/glossary/*`(전 언어)
  //   · `/{ja,es,zh}/{blog,shops,news}/*`(기계번역)
  //   · `/apps/*`(랜딩이 대표) · `/play/*`(게임 상세가 대표) · `/shops/admin`(가게 전용 작성기).
  //   ⚠️`/shops/` 제외도 함께 풀었다 — 홈이 더는 가게 목록이 아니라서 이제 **`/shops/` 가
  //     가게 디렉토리의 대표 주소**다(src/pages/shops/index.astro 와 세트).
  //   ★2026-12-07: **블로그는 다시 5개 언어 전부 색인**(ja·es·zh 글·목록을 사이트맵에 되돌림).
  //     글이 43편으로 줄었고 번역은 LLM 현지화 번역이라 직역 대량생성과 다르다.
  //     가게·업체 소식(shops·news)의 ja·es·zh 제외는 그대로. 페이지 쪽 robots 해제와 세트.
  //     사이트맵에 언어별 대응 주소(xhtml:link hreflang)도 싣는다 — 페이지의 <link rel=alternate> 와 같은 내용.
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ko',
        locales: { ko: 'ko', en: 'en', ja: 'ja', es: 'es', zh: 'zh' }, // 페이지의 hreflang(ko·en·ja·es·zh)과 같은 값
      },
      // 글 상세는 그 글의 발행일, 글 목록은 가장 최근 글의 날짜.
      // 그 밖의 페이지는 실제 변경일을 알 수 없으므로 **비워 둔다**(위 주석 참고).
      serialize: (item) => {
        const p = new URL(item.url).pathname;
        const m = p.match(/^\/(?:(?:en|ja|es|zh)\/)?blog\/([^/]+)\/$/);
        if (m) {
          const d = BLOG_DATES.get(m[1]);
          if (d) item.lastmod = d;
        } else if (/^\/(?:(?:en|ja|es|zh)\/)?blog\/$/.test(p) && NEWEST_POST) {
          item.lastmod = NEWEST_POST;
        }
        return item;
      },
      filter: (page) => {
        const p = new URL(page).pathname;
        if (/\/category(\/|$)/.test(p)) return false;
        if (/\/glossary(\/|$)/.test(p)) return false;
        if (/^\/(ja|es|zh)\/(shops|news)(\/|$)/.test(p)) return false;
        if (p.startsWith('/apps/') || p.startsWith('/play/')) return false;
        if (p.includes('/shops/admin')) return false;
        // 게시판 글 상세는 `?id=` 로만 열리는 빈 껍데기(내용은 Firestore 에서 온다) →
        // noindex 이고 사이트맵에서도 뺀다. 목록 `/board/` 는 남긴다.
        if (p.startsWith('/board/post')) return false;
        // 글쓰기 창도 마찬가지 — 팝업으로만 열리는 도구 페이지다.
        if (p.startsWith('/board/write')) return false;
        // 조스프로젝트1(비공개 도구) — 문의 페이지 맨 아래 링크로만 들어간다.
        // 개인 배송정보를 다루는 도구라 검색으로 흘러들어올 이유가 없다.
        // ⚠️페이지 쪽 noindex 와 **세트**다(한쪽만 고치면 서치콘솔이 오류로 잡는다).
        if (p.startsWith('/joss/')) return false;
        return true;
      },
    }),
  ],
});
