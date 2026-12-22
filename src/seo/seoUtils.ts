import { useEffect } from 'react';
import type { BlogPost, Course, SiteSettings } from '../types';

export const SITE_URL = 'https://gyansaimathsiitcenter.co.in';
// Keep JPG for og:image / twitter:image so older social scrapers always render previews reliably.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/src/assets/images/gyansai_hero_classroom_1795428135673.jpg`;

export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

export const DEFAULT_POSTAL_CODE = '431001';

export const MAPS_DEFAULT_QUERY = `Gyansai Maths IIT Center, Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra ${DEFAULT_POSTAL_CODE}`;

export function getGoogleMapsSearchUrl(mapQuery?: string, customUrl?: string): string {
  if (customUrl && /^https:\/\/(www\.)?(google\.com\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(customUrl.trim())) {
    return customUrl.trim();
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQuery || MAPS_DEFAULT_QUERY
  )}`;
}

export function getGoogleMapsDirectionsUrl(mapQuery?: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    mapQuery || MAPS_DEFAULT_QUERY
  )}`;
}

export function getConfiguredPostalCode(site?: Partial<SiteSettings>): string {
  const cleaned = (site?.postal_code || '').trim();
  return /^\d{6}$/.test(cleaned) ? cleaned : DEFAULT_POSTAL_CODE;
}

export function getFormattedAddress(site?: Partial<SiteSettings>): string {
  const pin = getConfiguredPostalCode(site);
  const raw = (site?.address || '').trim();
  if (!raw) {
    return `Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra – ${pin}`;
  }
  return raw.replace(/\b43100[15]\b/g, pin);
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  image?: string;
  jsonLd?: Record<string, unknown>[];
}

function setMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo({
  title,
  description,
  path,
  type = 'website',
  noindex = false,
  image = DEFAULT_OG_IMAGE,
  jsonLd,
}: SeoOptions) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    setMetaTag('meta[name="description"]', { name: 'description' }, description);
    setMetaTag(
      'meta[name="robots"]',
      { name: 'robots' },
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    setMetaTag('meta[property="og:type"]', { property: 'og:type' }, type);
    setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    setMetaTag('meta[property="og:title"]', { property: 'og:title' }, title);
    setMetaTag('meta[property="og:description"]', { property: 'og:description' }, description);
    setMetaTag('meta[property="og:image"]', { property: 'og:image' }, image);

    setMetaTag('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    setMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, image);

    const existingScript = document.getElementById('gyansai-jsonld');
    if (jsonLdKey) {
      let script = existingScript as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = 'gyansai-jsonld';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      const parsed = JSON.parse(jsonLdKey) as Record<string, unknown>[];
      const seenIds = new Set<string>();
      const cleaned: Record<string, unknown>[] = [];
      for (const node of parsed) {
        const copy = { ...node };
        delete copy['@context'];
        const nodeId = typeof copy['@id'] === 'string' ? copy['@id'] : '';
        if (nodeId) {
          if (seenIds.has(nodeId)) continue;
          seenIds.add(nodeId);
        }
        cleaned.push(copy);
      }
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': cleaned,
      });
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, type, noindex, image, jsonLdKey]);
}

function postalAddress(site?: Partial<SiteSettings>) {
  return {
    '@type': 'PostalAddress',
    streetAddress: 'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura',
    addressLocality: 'Chhatrapati Sambhajinagar',
    addressRegion: 'Maharashtra',
    postalCode: getConfiguredPostalCode(site),
    addressCountry: 'IN',
  };
}

export function buildOrganizationSchema(site: SiteSettings): Record<string, unknown> {
  const phones = [site.phone, site.secondary_phone].filter(Boolean);
  const sameAs = [site.instagram_url, site.youtube_url, site.facebook_url]
    .map((u) => (u || '').trim())
    .filter((u) => /^https?:\/\//i.test(u));
  return {
    '@type': 'EducationalOrganization',
    '@id': ORG_ID,
    name: site.institute_name || 'Gyansai Maths IIT Center',
    alternateName: ['Gyansai Maths Classes', 'KT Sir Maths Coaching'],
    url: `${SITE_URL}/`,
    description:
      site.seo_description ||
      'Class 11th and 12th Maths coaching by KT Sir in Chhatrapati Sambhajinagar for JEE Main, JEE Advanced, MHT-CET and Board Exams.',
    foundingDate: '2009',
    founder: { '@id': FOUNDER_ID },
    email: site.email || 'gyansaimathsiitcentertech@gmail.com',
    telephone: phones[0] || '+91 9970603939',
    address: postalAddress(site),
    areaServed: [
      { '@type': 'City', name: 'Chhatrapati Sambhajinagar', alternateName: 'Aurangabad' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
    ],
    image: DEFAULT_OG_IMAGE,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildLocalBusinessSchema(site: SiteSettings): Record<string, unknown> {
  const phones = [site.phone, site.secondary_phone].filter(Boolean);
  return {
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: site.institute_name || 'Gyansai Maths IIT Center',
    parentOrganization: { '@id': ORG_ID },
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    telephone: phones[0] || '+91 9970603939',
    email: site.email || 'gyansaimathsiitcentertech@gmail.com',
    address: postalAddress(site),
    hasMap: getGoogleMapsSearchUrl(site.map_query, site.google_maps_url),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:30',
        closes: '20:30',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Chhatrapati Sambhajinagar', alternateName: 'Aurangabad' },
      { '@type': 'Place', name: 'New Usmanpura, Chhatrapati Sambhajinagar' },
    ],
  };
}

export function buildWebSiteSchema(site: SiteSettings): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: site.institute_name || 'Gyansai Maths IIT Center',
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function buildFounderPersonSchema(site: SiteSettings): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: site.founder_name || 'Prof. Taterao Kendre (KT Sir)',
    alternateName: 'KT Sir',
    jobTitle: 'Founder, Director & Chief Mathematics Mentor',
    description:
      'Founder of Gyansai Maths IIT Center in New Usmanpura, Chhatrapati Sambhajinagar with 17+ years of Mathematics teaching experience since 2009 across IIT-JEE Main & Advanced, MHT-CET, Class 11–12 Boards, and Engineering Mathematics.',
    worksFor: { '@id': ORG_ID },
    knowsAbout: [
      'IIT-JEE Main Mathematics',
      'IIT-JEE Advanced Mathematics',
      'MHT-CET Mathematics',
      'Class 11 and 12 Board Mathematics',
      'Calculus and Coordinate Geometry',
      'Engineering Mathematics (DBATU & BAMU)',
    ],
    url: `${SITE_URL}/faculty`,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildCourseSchema(course: Course, site: SiteSettings): Record<string, unknown> {
  return {
    '@type': 'Course',
    '@id': `${SITE_URL}/courses/${course.slug}#course`,
    name: course.name,
    description: course.description,
    url: `${SITE_URL}/courses/${course.slug}`,
    provider: { '@id': ORG_ID },
    educationalLevel: course.class_level,
    teaches: course.target_exams,
    inLanguage: 'en-IN',
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: `${site.institute_name || 'Gyansai Maths IIT Center'}, New Usmanpura`,
        address: postalAddress(site),
      },
    },
  };
}

export function buildArticleSchema(post: BlogPost, site: SiteSettings): Record<string, unknown> {
  const isKtSir = /kendre|kt sir/i.test(post.author || '');
  return {
    '@type': 'Article',
    '@id': `${SITE_URL}/blogs/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_date,
    dateModified: post.published_date,
    image: DEFAULT_OG_IMAGE,
    inLanguage: 'en-IN',
    author: isKtSir
      ? { '@id': FOUNDER_ID }
      : {
          '@type': 'Person',
          name: post.author || 'Gyansai Academic Desk',
          worksFor: { '@id': ORG_ID },
        },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blogs/${post.slug}`,
    },
    about: site.institute_name || 'Gyansai Maths IIT Center',
  };
}

export interface ProgrammeOverviewRow {
  programme: string;
  classes: string;
  exams: string;
  duration: string;
  schedule: string;
  slug: string;
}

export const PROGRAMME_OVERVIEW_ROWS: ProgrammeOverviewRow[] = [
  {
    programme: 'Two-Year IIT-JEE Integrated',
    classes: 'Class 11th & 12th Science',
    exams: 'JEE Main, JEE Advanced, MHT-CET & Boards',
    duration: '2 Years',
    schedule: 'Morning & Evening Batches',
    slug: 'iit-jee-two-year-integrated',
  },
  {
    programme: 'MHT-CET & Board Mastery',
    classes: 'Class 11th & 12th Science',
    exams: 'MHT-CET & HSC / CBSE Board Exams',
    duration: '1–2 Years',
    schedule: 'Morning & Afternoon Batches',
    slug: 'mht-cet-board-mastery',
  },
  {
    programme: 'Dropper / Repeater JEE Batch',
    classes: 'Class 12th Pass / Repeater',
    exams: 'JEE Main, Advanced, MHT-CET & BITSAT',
    duration: '1 Year',
    schedule: 'Full-Day Morning + Practice',
    slug: 'jee-dropper-repeater-batch',
  },
  {
    programme: 'BITSAT & NDA Accelerator',
    classes: 'Class 11th & 12th',
    exams: 'BITSAT & UPSC NDA Paper-I',
    duration: '1 Year',
    schedule: 'Evening & Weekend Batches',
    slug: 'bitsat-nda-mathematics-accelerator',
  },
  {
    programme: 'Career Foundation Programme',
    classes: 'Classes 8, 9 & 10',
    exams: 'School Boards, NTSE & Olympiads',
    duration: '1–3 Years',
    schedule: 'After-School Evening Batches',
    slug: 'career-foundation-programme',
  },
  {
    programme: 'Engineering Mathematics (M1–M3)',
    classes: 'F.E. / S.E. Engineering',
    exams: 'DBATU, Dr. BAMU & Autonomous Exams',
    duration: 'Semester-Wise',
    schedule: 'Morning & Late-Evening Slots',
    slug: 'engineering-mathematics-batu',
  },
];

export const COURSE_FAQS: Record<string, FaqItem[]> = {
  'iit-jee-two-year-integrated': [
    {
      question:
        'Does this batch cover Class 11th & 12th HSC/CBSE Board Mathematics along with JEE Main and Advanced?',
      answer:
        'Yes. Lectures build every theorem from first principles so Class 11th and 12th Board descriptive writing, MHT-CET speed drills, and JEE Main & Advanced multi-concept problem solving progress together in one structured calendar.',
    },
    {
      question: 'Who teaches the IIT-JEE Maths coaching batch in New Usmanpura?',
      answer:
        'Core Mathematics lectures, Daily Practice Paper (DPP) reviews, and mistake-analysis sessions are personally led by Prof. Taterao Kendre (KT Sir) at our New Usmanpura campus in Chhatrapati Sambhajinagar.',
    },
    {
      question: 'How are student progress and doubts managed throughout the two years?',
      answer:
        'Students receive graded Level 1–3 DPPs, supervised post-class doubt-clearing hours, weekly Sunday chapter tests, and regular progress updates shared with parents.',
    },
  ],
  'mht-cet-board-mastery': [
    {
      question: 'Is this batch suitable for both Maharashtra State Board (HSC) and MHT-CET preparation?',
      answer:
        'Yes. It follows a dual-track schedule covering line-by-line HSC textbook theorems and proofs alongside timed 90-minute MHT-CET objective MCQ speed drills.',
    },
    {
      question: 'Are full-length MHT-CET computer-based mock tests included?',
      answer:
        'Yes. Students practice on 25+ full-length MHT-CET pattern tests through our weekly assessment schedule and the Gyansai e-Exam Online Test Portal.',
    },
    {
      question: 'Where are the Class 11th and 12th Maths classes held?',
      answer: `Classes are held at Gyansai Maths IIT Center, opposite Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar – ${DEFAULT_POSTAL_CODE}.`,
    },
  ],
  'jee-dropper-repeater-batch': [
    {
      question: 'How is the Dropper / Repeater batch structured for JEE Main January and April attempts?',
      answer:
        'The year opens with a diagnostic gap audit, rebuilds full Class 11 and 12 Mathematics systematically with daily 4-hour supervised practice, and runs bi-weekly full-syllabus mock papers timed before both JEE Main attempts.',
    },
    {
      question: 'Can repeater students also prepare for MHT-CET and BITSAT alongside JEE?',
      answer:
        'Yes. The complete Class 11 and 12 syllabus and test series support JEE Main, JEE Advanced, MHT-CET, and BITSAT preparation.',
    },
  ],
  'bitsat-nda-mathematics-accelerator': [
    {
      question: 'Does this course cover the complete UPSC NDA Paper-I Mathematics syllabus?',
      answer:
        'Yes. Algebra, Matrices, Trigonometry, Analytical Geometry, Calculus, Probability, and Statistics are taught with 15 years of solved NDA and BITSAT memory-based questions.',
    },
    {
      question: 'When are the BITSAT & NDA accelerator classes scheduled?',
      answer:
        'Evening and weekend batches are offered so Class 11 and 12 students can attend comfortably alongside regular school or junior college hours.',
    },
  ],
  'career-foundation-programme': [
    {
      question: 'Which boards are supported in the Classes 8–10 Foundation Maths batch?',
      answer:
        'Students from SSC (Maharashtra State Board), CBSE, and ICSE schools benefit from strengthened board fundamentals paired with early Olympiad (IMO / IOQM) and scholarship preparation.',
    },
    {
      question: 'How does Foundation help students later in Class 11 IIT-JEE and MHT-CET?',
      answer:
        'Early comfort with algebraic fluency, quadratics, number theory, and geometry proofs reduces the transition jump when students enter Class 11 Science Mathematics.',
    },
  ],
  'engineering-mathematics-batu': [
    {
      question: 'Which universities and engineering Maths papers are covered?',
      answer:
        'The batch covers Engineering Mathematics M1, M2, and M3 aligned with Dr. Babasaheb Ambedkar Technological University (DBATU), Dr. BAMU, and autonomous engineering college syllabi in Chhatrapati Sambhajinagar.',
    },
    {
      question: 'Are backlog-clearing and rapid revision tracks available?',
      answer:
        'Yes. Both regular semester batches and focused backlog-clearing / end-semester revision marathons are offered in morning and late-evening college-friendly slots.',
    },
  ],
};
