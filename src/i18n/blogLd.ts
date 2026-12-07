// 블로그 글 상세의 구조화 데이터(BlogPosting + BreadcrumbList) — ko·다국어 두 템플릿이 같이 쓴다.
// ★2026-12-07: 발행처가 옛 이름 'Tech Decode' 로 박혀 있던 것을 사이트 이름으로 고쳤다.
import { SITE_NAME, htmlLang, ui, type Lang } from './ui';
import { localizeUrl } from './utils';

interface PostData { title: string; description: string; date: Date; author: string; category?: string; key: string; }

export function blogLd(d: PostData, lang: Lang, pageUrl: string, imageUrl: string, site: URL) {
  const abs = (p: string) => new URL(p, site).href;
  const blogHome = abs(localizeUrl('/blog/', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: d.title.slice(0, 110),
      description: d.description,
      inLanguage: htmlLang[lang],
      datePublished: d.date.toISOString(),
      dateModified: d.date.toISOString(),
      author: { '@type': 'Person', name: d.author, url: abs(localizeUrl('/about/', lang)) },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: abs('/'), logo: { '@type': 'ImageObject', url: abs('/logo-512.png') } },
      image: imageUrl,
      url: pageUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      isPartOf: { '@type': 'Blog', name: (ui as any)[lang]?.archive_title ?? SITE_NAME, url: blogHome },
      ...(d.category ? { articleSection: d.category } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: abs(localizeUrl('/', lang)) },
        { '@type': 'ListItem', position: 2, name: (ui as any)[lang]?.archive_title ?? 'Blog', item: blogHome },
        { '@type': 'ListItem', position: 3, name: d.title, item: pageUrl },
      ],
    },
  ];
}
