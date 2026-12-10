import {dateLocaleFor} from '@/i18n';

/** Pick a localized string, falling back to English for unknown locales. */
function pick(locale: string, map: Record<string, string>): string {
  return map[locale] ?? map.en;
}

export function generateOrganizationSchema(locale: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.livboss.com';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LIVBOSS',
    alternateName: '肝动力',
    url: siteUrl,
    logo: `${siteUrl}/logo/livboss-logo.svg`,
    description: pick(locale, {
      zh: '高端护肝补充剂品牌，采用西兰花芽精华配方',
      'zh-hk': '高端護肝補充劑品牌，採用西蘭花芽精華配方',
      ja: '高級肝臓サポートサプリメント、ブロッコリースプラウト配合',
      en: 'Premium liver health supplement brand with broccoli sprout formula',
    }),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'hello@livboss.com',
      availableLanguage: ['English', 'Chinese', 'Japanese'],
    },
    sameAs: [
      // Add social media links when available
    ],
  };
}

export function generateProductSchema(locale: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.livboss.com';
  const localePath = locale === 'en' ? '' : `/${locale}`;
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'LIVBOSS Broccoli Sprout Formula',
    description: pick(locale, {
      zh: '高浓度西兰花芽提取物，含有效护肝成分萝卜硫素',
      'zh-hk': '高濃度西蘭花芽提取物，含有效護肝成分蘿蔔硫素',
      ja: '高濃度ブロッコリースプラウトエキス、スルフォラファン配合',
      en: 'High-concentration broccoli sprout extract with sulforaphane for liver support',
    }),
    image: `${siteUrl}/images/hero-livboss-broccoli.jpg`,
    brand: {
      '@type': 'Brand',
      name: 'LIVBOSS',
    },
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}${localePath}/products`,
      priceCurrency: 'USD',
      price: '49.99',
      availability: 'https://schema.org/PreOrder',
      priceValidUntil: '2026-12-31',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '127',
    },
  };
}

export function generateWebsiteSchema(locale: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.livboss.com';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LIVBOSS',
    url: siteUrl,
    description: pick(locale, {
      zh: 'LIVBOSS 肝动力 - 专业护肝健康品牌',
      'zh-hk': 'LIVBOSS 肝動力 - 專業護肝健康品牌',
      ja: 'LIVBOSS - プロフェッショナル肝臓ウェルネスブランド',
      en: 'LIVBOSS - Professional Liver Wellness Brand',
    }),
    inLanguage: dateLocaleFor(locale),
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function generateBreadcrumbSchema(items: Array<{name: string; url: string}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
