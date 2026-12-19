import { useEffect } from 'react';
import type { BlogPost, Course, SiteSettings } from '../types';

export const SITE_URL = 'https://gyansaimathsiitcenter.co.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/src/assets/images/gyansai_hero_classroom_1795428135673.jpg`;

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
      script.textContent = JSON.stringify(
        parsed.length === 1 ? parsed[0] : { '@context': 'https://schema.org', '@graph': parsed }
      );
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, type, noindex, image, jsonLdKey]);
}

export function buildOrganizationSchema(site: SiteSettings): Record<string, unknown> {
  const phones = [site.phone, site.secondary_phone].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: site.institute_name || 'Gyansai Maths IIT Center',
    url: `${SITE_URL}/`,
    description:
      site.seo_description ||
      'Mathematics coaching institute in New Usmanpura, Chhatrapati Sambhajinagar for IIT-JEE (Main & Advanced), MHT-CET, Class 11–12 Boards, BITSAT, NDA, Foundation, and Engineering Mathematics since 2009.',
    foundingDate: '2009',
    founder: {
      '@type': 'Person',
      name: site.founder_name || 'Prof. Taterao Kendre (KT Sir)',
      jobTitle: 'Founder & Chief Mathematics Mentor',
    },
    email: site.email || 'gyansaimathsiitcentertech@gmail.com',
    telephone: phones[0] || '+91 9970603939',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura',
      addressLocality: 'Chhatrapati Sambhajinagar',
      addressRegion: 'Maharashtra',
      postalCode: '431001',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
      { '@type': 'AdministrativeArea', name: 'Maharashtra' },
    ],
    openingHours: 'Mo-Su 07:30-20:30',
    image: DEFAULT_OG_IMAGE,
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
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
    '@context': 'https://schema.org',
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
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    url: `${SITE_URL}/courses/${course.slug}`,
    provider: {
      '@type': 'EducationalOrganization',
      name: site.institute_name || 'Gyansai Maths IIT Center',
      sameAs: `${SITE_URL}/`,
    },
    educationalLevel: course.class_level,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: `${site.institute_name || 'Gyansai Maths IIT Center'}, New Usmanpura`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura',
          addressLocality: 'Chhatrapati Sambhajinagar',
          addressRegion: 'Maharashtra',
          postalCode: '431001',
          addressCountry: 'IN',
        },
      },
    },
  };
}

export function buildArticleSchema(post: BlogPost, site: SiteSettings): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_date,
    author: {
      '@type': 'Person',
      name: post.author || 'Prof. Taterao Kendre (KT Sir)',
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: site.institute_name || 'Gyansai Maths IIT Center',
      url: `${SITE_URL}/`,
    },
    mainEntityOfPage: `${SITE_URL}/blogs/${post.slug}`,
  };
}

export const COURSE_FAQS: Record<string, FaqItem[]> = {
  'iit-jee-two-year-integrated': [
    {
      question: 'Does this batch cover Class 11 & 12 HSC/CBSE Board Mathematics along with JEE Main and Advanced?',
      answer:
        'Yes. Lectures build every theorem from first principles so Class 11 and 12 Board descriptive writing, MHT-CET speed drills, and JEE Main & Advanced multi-concept problem solving progress together in one structured calendar.',
    },
    {
      question: 'Who teaches the Two-Year IIT-JEE Mathematics batch in New Usmanpura?',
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
      question: 'Where are the 11th and 12th Maths classes held?',
      answer:
        'Classes are held at Gyansai Maths IIT Center, opposite Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar – 431001.',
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
