import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { APPROACH_STEPS, ASSETS } from '../data/gyansaiData';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/SafeImage';
import { DualTitle } from '../components/SectionHeading';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildFounderPersonSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  getConfiguredPostalCode,
  getFormattedAddress,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsSearchUrl,
  ORG_ID,
  SITE_URL,
  type FaqItem,
  usePageSeo,
} from '../seo/seoUtils';
import { trackEvent } from '../utils/analytics';

interface LandingConfig {
  path: string;
  breadcrumbName: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  defaultClass: string;
  defaultExam: string;
  sourceKey: string;
  dateLabel: string;
  dateField: 'batch_start_date_11th' | 'batch_start_date_12th' | 'scholarship_exam_date' | 'none';
  courseSummary: string;
  targetStudents: string[];
  syllabusFocus: string[];
  highlights: string[];
  resultCategories: string[];
  faqs: FaqItem[];
  relatedLinks: { label: string; to: string }[];
}

function LandingPageTemplate({ config }: { config: LandingConfig }) {
  const { site, results } = useSite();
  const postalCode = getConfiguredPostalCode(site);
  const formattedAddress = getFormattedAddress(site);
  const waDigits = (site.whatsapp || site.phone || '').replace(/\D/g, '');
  const waText = `Hello ${site.institute_name}, I would like to enquire about ${config.breadcrumbName} (2027–28).`;

  const configuredDate =
    config.dateField !== 'none' ? (site[config.dateField] || '').trim() : '';

  const matchingResults = results
    .filter((r) => config.resultCategories.length === 0 || config.resultCategories.includes(r.category))
    .slice(0, 3);

  const displayResults = matchingResults.length > 0 ? matchingResults : results.slice(0, 3);

  const courseNode =
    config.path !== '/scholarship-test'
      ? {
          '@type': 'Course',
          '@id': `${SITE_URL}${config.path}#course`,
          name: config.h1,
          description: config.description,
          url: `${SITE_URL}${config.path}`,
          provider: { '@id': ORG_ID },
          educationalLevel: config.defaultClass || 'Class 11 & 12 Science',
          teaches: config.defaultExam || 'Mathematics',
          inLanguage: 'en-IN',
          hasCourseInstance: {
            '@type': 'CourseInstance',
            courseMode: 'onsite',
            location: {
              '@type': 'Place',
              name: `${site.institute_name}, New Usmanpura`,
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Opp. Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura',
                addressLocality: 'Chhatrapati Sambhajinagar',
                addressRegion: 'Maharashtra',
                postalCode,
                addressCountry: 'IN',
              },
            },
          },
        }
      : null;

  usePageSeo({
    title: config.title,
    description: config.description,
    path: config.path,
    jsonLd: [
      buildOrganizationSchema(site),
      buildLocalBusinessSchema(site),
      buildFounderPersonSchema(site),
      ...(courseNode ? [courseNode] : []),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: config.breadcrumbName, path: config.path },
      ]),
      buildFaqSchema(config.faqs),
    ],
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#13254B] text-white">
        <SafeImage
          src={config.heroImage}
          alt={config.h1}
          width={1376}
          height={768}
          eager
          className="absolute inset-0 h-full w-full opacity-25"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(19,37,75,0.96) 0%, rgba(31,56,107,0.88) 60%, rgba(19,37,75,0.75) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="shell relative z-10 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/70">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#FFBE1B]">{config.breadcrumbName}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFBE1B]">
                {config.kicker}
              </p>
              <h1 className="display-face mt-2.5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                {config.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {config.subtitle}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/95">
                <Calendar className="h-4 w-4 text-[#FFBE1B]" aria-hidden="true" />
                <span>
                  {config.dateLabel}:{' '}
                  <strong className="text-[#FFBE1B]">
                    {configuredDate || 'Contact campus office for confirmed date'}
                  </strong>
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${site.phone.replace(/\s+/g, '')}`}
                  onClick={() =>
                    trackEvent('phone_click', { cta_location: `landing_${config.sourceKey}` })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#AA2451] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8E1C42]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                {waDigits && (
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { cta_location: `landing_${config.sourceKey}` })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5b]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
                <Link
                  to="/admission"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <span>Admission Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white p-5 text-slate-900 shadow-2xl sm:p-6">
              <h2 className="display-face text-xl font-bold text-[#1F386B]">
                Quick <span className="text-[#AA2451]">Enquiry 2027–28</span>
              </h2>
              <p className="mb-4 mt-1 text-xs text-slate-600">
                Get batch timings, syllabus plan, and counselling slot from our New Usmanpura desk.
              </p>
              <EnquiryForm
                source={config.sourceKey}
                defaultClass={config.defaultClass}
                defaultExam={config.defaultExam}
                submitLabel="Request Counselling Call"
                quick
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programme Details & Target Students */}
      <section className="shell py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div>
              <h2 className="display-face text-2xl font-bold text-[#1F386B] sm:text-3xl">
                Programme <span className="text-[#AA2451]">Overview</span>
              </h2>
              <div className="section-rule mt-2.5" aria-hidden="true" />
              <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
                {config.courseSummary}
              </p>
            </div>

            <div className="surface p-6">
              <h3 className="display-face flex items-center gap-2 text-lg font-bold text-[#1F386B]">
                <BookOpen className="h-5 w-5 text-[#AA2451]" aria-hidden="true" />
                <span>Key Academic Highlights</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                {config.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface p-6">
              <h3 className="display-face flex items-center gap-2 text-lg font-bold text-[#1F386B]">
                <Users className="h-5 w-5 text-[#AA2451]" aria-hidden="true" />
                <span>Who Should Join</span>
              </h3>
              <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
                {config.targetStudents.map((st) => (
                  <li key={st} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1F386B]" aria-hidden="true" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface bg-[#F5F7FB] p-6">
              <h3 className="display-face flex items-center gap-2 text-lg font-bold text-[#1F386B]">
                <GraduationCap className="h-5 w-5 text-[#AA2451]" aria-hidden="true" />
                <span>Core Mathematics Coverage</span>
              </h3>
              <ul className="mt-3.5 space-y-2 text-sm text-slate-700">
                {config.syllabusFocus.map((topic) => (
                  <li key={topic} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AA2451]" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="shell">
          <DualTitle
            lead="KT Sir’s"
            accent="Teaching Methodology"
            subtitle="Personal Mathematics mentorship by Prof. Taterao Kendre (KT Sir) since 2009 at New Usmanpura, Chhatrapati Sambhajinagar."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div key={step.step} className="surface p-5">
                <span className="font-mono-num text-xs font-bold text-[#AA2451]">
                  STEP {step.step}
                </span>
                <h3 className="display-face mt-1.5 text-lg font-bold text-[#1F386B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Achievements */}
      <section className="shell py-12 sm:py-16">
        <DualTitle
          lead="Verified"
          accent="Student Results"
          subtitle="Published academic records from Gyansai Maths IIT Center batches."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {displayResults.map((res) => (
            <article key={res.id} className="surface overflow-hidden">
              <div className="flex items-center justify-between bg-[#1F386B] px-5 py-3 text-white">
                <span className="text-xs font-medium text-white/80">
                  {res.category} · {res.academic_year}
                </span>
                <span className="font-mono-num text-base font-bold text-[#FFBE1B]">{res.score}</span>
              </div>
              <div className="p-5">
                <h3 className="display-face text-lg font-bold text-[#1F386B]">
                  {res.student_name}
                </h3>
                <p className="mt-1 text-sm text-slate-700">{res.achievement_title}</p>
                {res.college_admitted && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#AA2451]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{res.college_admitted}</span>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            to="/results"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F386B] hover:text-[#AA2451]"
          >
            <span>Explore all verified student results</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="shell">
          <DualTitle lead="Frequently" accent="Asked Questions" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {config.faqs.map((faq) => (
              <details key={faq.question} className="surface group p-5">
                <summary className="display-face flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-[#1F386B]">
                  <span>{faq.question}</span>
                  <span
                    className="shrink-0 text-lg font-normal text-[#AA2451] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Location & CTA */}
      <section className="shell py-12 sm:py-16">
        <div className="surface grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="display-face text-2xl font-bold text-[#1F386B]">
              Visit Our <span className="text-[#AA2451]">New Usmanpura Campus</span>
            </h2>
            <div className="section-rule mt-2.5" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                <span>{formattedAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                <span className="font-mono-num">
                  <a
                    href={`tel:${site.phone.replace(/\s+/g, '')}`}
                    onClick={() =>
                      trackEvent('phone_click', { cta_location: `landing_campus_${config.sourceKey}` })
                    }
                    className="font-semibold text-[#1F386B] hover:underline"
                  >
                    {site.phone}
                  </a>
                  {site.secondary_phone && ` / ${site.secondary_phone}`}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                <span>{site.office_hours}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getGoogleMapsDirectionsUrl(site.map_query)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F386B] px-4 py-2 text-xs font-bold text-white hover:bg-[#13254B]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={getGoogleMapsSearchUrl(site.map_query, site.google_maps_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-[#1F386B] hover:bg-slate-50"
              >
                <span>View on Google Maps</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl bg-[#1F386B] p-6 text-white">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFBE1B]">
                Explore Related Programmes
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {config.relatedLinks.map((lnk) => (
                  <li key={lnk.to}>
                    <Link
                      to={lnk.to}
                      className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FFBE1B]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lnk.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/admission"
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#AA2451] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#8E1C42]"
            >
              Apply for 2027–28 Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function Class11MathsPage() {
  return (
    <LandingPageTemplate
      config={{
        path: '/11th-maths-classes',
        breadcrumbName: '11th Maths Classes',
        title: '11th Maths Classes in Chhatrapati Sambhajinagar | Gyansai',
        description:
          'Join Class 11th Science Mathematics classes by KT Sir in New Usmanpura, Chhatrapati Sambhajinagar for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET 2027–28.',
        kicker: 'Admissions 2027–28 · Class 10 Moving to Class 11',
        h1: 'Class 11th Maths Classes in Chhatrapati Sambhajinagar',
        subtitle:
          'Build strong first-principles foundations in Algebra, Trigonometry, Coordinate Geometry, and Calculus with Prof. Taterao Kendre (KT Sir) right from Day 1 of Class 11 Science.',
        heroImage: ASSETS.hero,
        defaultClass: 'Class 11 (Science)',
        defaultExam: 'JEE + MHT-CET + Boards',
        sourceKey: 'landing-11th-maths',
        dateLabel: 'Class 11th Batch Commencement',
        dateField: 'batch_start_date_11th',
        courseSummary:
          'Class 11 is the decisive bridge between school Mathematics and competitive engineering entrance exams. Our dedicated 11th Science Mathematics batches at New Usmanpura align HSC/CBSE textbook concepts seamlessly with MHT-CET, JEE Main, and JEE Advanced problem-solving patterns — ensuring students develop calm analytical confidence instead of formula memorisation.',
        targetStudents: [
          'Students completing Class 10 (SSC, CBSE, or ICSE) moving into Class 11 Science',
          'Aspirants targeting IIT-JEE Main, JEE Advanced, or MHT-CET in 2029',
          'Learners wanting small batch sizes with direct mentoring by KT Sir',
          'Students who want board theorem writing and MCQ speed built together',
        ],
        syllabusFocus: [
          'Trigonometry, Trigonometric Equations & Solution of Triangles',
          'Quadratic Equations, Sequences & Series, Binomial Theorem & Permutations',
          'Straight Lines, Circles, Parabola, Ellipse & Hyperbola',
          'Sets, Relations, Functions, Limits & Introduction to Differentiation',
          'Complex Numbers, Probability & Statistics',
        ],
        highlights: [
          'Direct classroom instruction by Prof. Taterao Kendre (KT Sir)',
          'Graded Daily Practice Papers (DPP): Level 1 (Boards/CET) to Level 3 (JEE Advanced)',
          'Same-day doubt solving in the supervised New Usmanpura study hall',
          'Weekly Sunday chapter tests with written performance reports for parents',
          'Early scholarship eligibility through the Gyansai Maths Aptitude Test (GMAT)',
        ],
        resultCategories: ['IIT-JEE', 'MHT-CET', 'Board Exams'],
        faqs: [
          {
            question: 'When should a Class 10 student join 11th Maths classes?',
            answer:
              'Joining shortly after Class 10 board exams helps students transition smoothly into Class 11 Algebra, Trigonometry, and Coordinate Geometry before junior college schedules get busy. Contact our office for confirmed 2027–28 batch dates.',
          },
          {
            question: 'Are both HSC (Maharashtra State Board) and CBSE students supported?',
            answer:
              'Yes. Core concepts are taught from first principles covering both HSC and NCERT syllabi alongside JEE Main, JEE Advanced, and MHT-CET problem sets.',
          },
          {
            question: 'Can we attend a counselling session before enrolling?',
            answer:
              'Yes. Students and parents can visit our campus opposite Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura to speak directly with KT Sir and review sample DPPs.',
          },
        ],
        relatedLinks: [
          { label: '12th Maths Classes', to: '/12th-maths-classes' },
          { label: 'JEE Main & Advanced Coaching', to: '/jee-maths-coaching' },
          { label: 'MHT-CET Maths Coaching', to: '/mht-cet-maths-coaching' },
          { label: 'GMAT Scholarship Test', to: '/scholarship-test' },
        ],
      }}
    />
  );
}

export function Class12MathsPage() {
  return (
    <LandingPageTemplate
      config={{
        path: '/12th-maths-classes',
        breadcrumbName: '12th Maths Classes',
        title: '12th Maths Classes in Chhatrapati Sambhajinagar | Gyansai',
        description:
          'Focused Class 12th Science Maths coaching by KT Sir in New Usmanpura, Chhatrapati Sambhajinagar for HSC/CBSE Boards, JEE Main, JEE Advanced and MHT-CET.',
        kicker: 'Admissions 2027–28 · Class 12 Science Board & Entrance',
        h1: 'Class 12th Maths Classes in Chhatrapati Sambhajinagar',
        subtitle:
          'Master Calculus, Vectors, 3D Geometry, Matrices, and Probability with dual focus on 95+ HSC/CBSE Board scores and 99+ percentile performance in JEE Main & MHT-CET.',
        heroImage: ASSETS.courseDesk,
        defaultClass: 'Class 12 (Science)',
        defaultExam: 'JEE + MHT-CET + Boards',
        sourceKey: 'landing-12th-maths',
        dateLabel: 'Class 12th Batch Commencement',
        dateField: 'batch_start_date_12th',
        courseSummary:
          'Class 12 carries decisive weightage in both Board examinations and competitive entrance tests — including 80% weightage in MHT-CET Mathematics. Our New Usmanpura batches combine full syllabus mastery, step-by-step board presentation practice, and timed mock testing on the Gyansai e-Exam portal so students enter exam season thoroughly prepared.',
        targetStudents: [
          'Students entering Class 12 Science (HSC or CBSE) for the 2027–28 session',
          'Students aiming to strengthen Calculus, Vectors, and 3D Geometry rapidly',
          'Aspirants balancing Board examinations with JEE Main Jan/April and MHT-CET',
          'Students seeking structured weekly tests and mistake-log mentoring',
        ],
        syllabusFocus: [
          'Differentiation, Applications of Derivatives, Indefinite & Definite Integration',
          'Differential Equations & Area Under Curves',
          'Mathematical Logic, Matrices & Determinants, Linear Programming',
          'Vectors, Three-Dimensional Geometry (Lines & Planes)',
          'Probability Distribution, Binomial Distribution & Pair of Straight Lines',
        ],
        highlights: [
          'Balanced weekday descriptive Board practice + weekend objective MCQ sprints',
          'Selective revision of key Class 11 prerequisite chapters (Conics & Trigonometry)',
          '20-year solved JEE Main, MHT-CET, and HSC Board question banks',
          'Full-length OMR & CBT-pattern mock tests with individual paper analysis',
          'Direct parent updates on attendance and weekly test performance',
        ],
        resultCategories: ['Board Exams', 'MHT-CET', 'IIT-JEE'],
        faqs: [
          {
            question: 'My Class 11 Mathematics had gaps. Can I still join the 12th batch?',
            answer:
              'Yes. We map prerequisite topics like Trigonometry, Functions, and Coordinate Geometry into structured bridge drills so Class 12 chapters remain clear and manageable.',
          },
          {
            question: 'How do you prepare students for both Board theory papers and MHT-CET MCQs?',
            answer:
              'Weekdays focus on clean theorem proofs and full-step Board presentation, while weekends run timed 90-minute objective speed drills mirroring MHT-CET and JEE Main.',
          },
          {
            question: 'How can parents check weekly test performance?',
            answer:
              'Attendance records, weekly test scores, and faculty feedback are shared regularly with parents, with scheduled one-on-one counselling meetings.',
          },
        ],
        relatedLinks: [
          { label: '11th Maths Classes', to: '/11th-maths-classes' },
          { label: 'JEE Main & Advanced Coaching', to: '/jee-maths-coaching' },
          { label: 'MHT-CET Maths Coaching', to: '/mht-cet-maths-coaching' },
          { label: 'Online e-Exams & Mock Tests', to: '/exams' },
        ],
      }}
    />
  );
}

export function JeeMathsPage() {
  return (
    <LandingPageTemplate
      config={{
        path: '/jee-maths-coaching',
        breadcrumbName: 'JEE Maths Coaching',
        title: 'JEE Main & Advanced Maths Coaching in Chhatrapati Sambhajinagar | Gyansai',
        description:
          'IIT-JEE Main & Advanced Maths coaching in New Usmanpura, Chhatrapati Sambhajinagar by KT Sir. Two-Year & Dropper batches for 2027–28.',
        kicker: 'IIT-JEE Main & Advanced · Est. 2009',
        h1: 'JEE Main & Advanced Maths Coaching in Chhatrapati Sambhajinagar',
        subtitle:
          'Deep analytical Mathematics preparation designed for IITs, NITs, and IIITs — personal mentoring by KT Sir, graded Level 1–3 DPPs, and full-syllabus CBT mock analysis.',
        heroImage: ASSETS.mentoring,
        defaultClass: 'Class 11 (Science)',
        defaultExam: 'JEE Main',
        sourceKey: 'landing-jee-maths',
        dateLabel: 'Next JEE Batch Update',
        dateField: 'batch_start_date_11th',
        courseSummary:
          'Mathematics consistently decides final percentiles in JEE Main and ranks in JEE Advanced. Gyansai Maths IIT Center provides focused, single-subject mastery in New Usmanpura where every theorem is derived visually, multi-concept problems are dissected methodically, and every student maintains a personal mistake-log notebook reviewed by Prof. Taterao Kendre (KT Sir).',
        targetStudents: [
          'Class 11 & 12 Science students targeting IITs, NITs, IIITs, and BITS',
          'Class 12 pass / repeater students enrolling for a focused 1-year JEE jump',
          'Students who want dedicated Mathematics depth alongside Physics & Chemistry',
          'Aspirants seeking calm exam temperament and negative-marking control',
        ],
        syllabusFocus: [
          'Differential & Integral Calculus with graphical intuition and Leibnitz/King properties',
          'Coordinate Geometry (Lines, Circles, Conic Sections & Locus problems)',
          'Algebra: Quadratics, Complex Numbers, Matrices, Permutations & Binomial Theorem',
          'Vectors, 3D Geometry, Probability & Statistics',
          'Multi-concept Integer, Paragraph & Multiple-Correct JEE Advanced drills',
        ],
        highlights: [
          'Two-Year Integrated (11th + 12th) and One-Year Dropper / Repeater tracks',
          'Daily Practice Papers (DPPs) checked regularly to prevent chapter backlogs',
          'Bi-weekly & full-syllabus CBT pattern tests via Gyansai e-Exam Portal',
          'Dedicated doubt-clearing desk and quiet supervised self-study room',
          'Structured preparation supporting both January and April JEE Main attempts',
        ],
        resultCategories: ['IIT-JEE', 'BITSAT & NDA'],
        faqs: [
          {
            question: 'Who leads the JEE Main and Advanced Mathematics classes?',
            answer:
              'Core JEE Mathematics batches, DPP reviews, and strategy sessions are personally led by Prof. Taterao Kendre (KT Sir), supported by senior faculty at our New Usmanpura campus.',
          },
          {
            question: 'Is there a separate batch for Class 12 pass JEE repeaters / droppers?',
            answer:
              'Yes. Our One-Year Dropper / Repeater JEE Rank Booster offers intensive Class 11 + 12 rebuilding, daily supervised practice, and full-syllabus mock papers.',
          },
          {
            question: 'Does the JEE batch also cover MHT-CET and Board Mathematics?',
            answer:
              'Yes. Our syllabus calendar naturally covers HSC/CBSE Board descriptive writing and MHT-CET objective speed practice alongside JEE Main and Advanced.',
          },
        ],
        relatedLinks: [
          { label: 'Two-Year IIT-JEE Integrated Details', to: '/courses/iit-jee-two-year-integrated' },
          { label: 'Dropper / Repeater JEE Batch', to: '/courses/jee-dropper-repeater-batch' },
          { label: 'MHT-CET Maths Coaching', to: '/mht-cet-maths-coaching' },
          { label: 'Verified IIT-JEE Results', to: '/results' },
        ],
      }}
    />
  );
}

export function MhtCetMathsPage() {
  return (
    <LandingPageTemplate
      config={{
        path: '/mht-cet-maths-coaching',
        breadcrumbName: 'MHT-CET Maths Coaching',
        title: 'MHT-CET Maths Coaching in Chhatrapati Sambhajinagar | Gyansai',
        description:
          'MHT-CET Maths coaching in New Usmanpura, Chhatrapati Sambhajinagar for COEP, VJTI, PICT & SPIT aspirants. Timed 90-minute drills & HSC Board alignment.',
        kicker: 'MHT-CET (Engineering) · 100 Marks in Mathematics',
        h1: 'MHT-CET Maths Coaching in Chhatrapati Sambhajinagar',
        subtitle:
          'Mathematics carries 50% of the entire MHT-CET PCM score (100 of 200 marks) with zero negative marking. Master speed, accuracy, and HSC textbook fluency with KT Sir.',
        heroImage: ASSETS.studyHall,
        defaultClass: 'Class 12 (Science)',
        defaultExam: 'MHT-CET',
        sourceKey: 'landing-mht-cet',
        dateLabel: 'Next MHT-CET Batch Update',
        dateField: 'batch_start_date_12th',
        courseSummary:
          'In MHT-CET Engineering, Mathematics alone equals Physics and Chemistry combined. Achieving a high score in 90 minutes requires complete command over Maharashtra State Board (HSC) textbooks plus disciplined MCQ pacing. Our New Usmanpura coaching programme pairs line-by-line HSC theorem teaching with 25+ timed CBT-pattern MHT-CET mock assessments.',
        targetStudents: [
          'Class 11 & 12 Science students targeting COEP Pune, VJTI Mumbai, PICT, and SPIT',
          'Students preparing for both HSC Board Mathematics and MHT-CET PCM',
          'JEE aspirants seeking top-percentile MHT-CET backup scores through speed drills',
          'Students needing structured 90-minute exam pacing practice',
        ],
        syllabusFocus: [
          'Full 80% Class 12 HSC weightage: Calculus, Vectors, 3D Lines/Planes, Logic & Matrices',
          'Key 20% Class 11 weightage: Trigonometry II, Straight Line, Circle, Conics & Probability',
          'Line-by-line Maharashtra State Board solved examples & miscellaneous exercises',
          'Formula compendiums & time-saving MCQ verification checks',
          'Three-pass 90-minute exam strategy to maximize attempts cleanly',
        ],
        highlights: [
          'Dual-track calendar for HSC Board step-writing + MHT-CET MCQ speed',
          '25+ timed 90-minute mock tests mirroring exact MHT-CET computer-based format',
          'Zero-negative-marking attempt strategy and shift-wise analysis',
          'Regular access to Gyansai e-Exam Online Test Portal (gyansaipp.vercel.app)',
          'Personal doubt clearing and weekly parent progress reports',
        ],
        resultCategories: ['MHT-CET', 'Board Exams'],
        faqs: [
          {
            question: 'How much weightage does Class 11 vs Class 12 have in MHT-CET Maths?',
            answer:
              'MHT-CET Engineering Mathematics gives 20% weightage to selected Class 11 chapters and 80% weightage to Class 12 Maharashtra State Board chapters — all covered systematically in our batches.',
          },
          {
            question: 'Are full-length computer-based (CBT) mock tests included?',
            answer:
              'Yes. Students practice timed 90-minute, 50-question (100 marks) mock tests on our campus schedule and online e-Exam portal.',
          },
          {
            question: 'Where are the MHT-CET Maths classes located?',
            answer:
              'Opposite Sant Eknath Rang Mandir Road, Below Laptop Bazar, New Usmanpura, Chhatrapati Sambhajinagar.',
          },
        ],
        relatedLinks: [
          { label: 'MHT-CET & Board Mastery Course', to: '/courses/mht-cet-board-mastery' },
          { label: '12th Maths Classes', to: '/12th-maths-classes' },
          { label: 'MHT-CET 90-Minute Maths Guide', to: '/blogs/mht-cet-99-percentile-maths-plan' },
          { label: 'Verified MHT-CET Results', to: '/results' },
        ],
      }}
    />
  );
}

export function ScholarshipTestPage() {
  return (
    <LandingPageTemplate
      config={{
        path: '/scholarship-test',
        breadcrumbName: 'Scholarship Test',
        title: 'GMAT Scholarship Test 2027–28 | Gyansai Maths IIT Center',
        description:
          'Register for the Gyansai Maths Aptitude & Scholarship Test (GMAT) in New Usmanpura, Chhatrapati Sambhajinagar for Class 10 moving to Class 11 IIT-JEE and MHT-CET batches.',
        kicker: 'GMAT · Admission cum Scholarship Examination',
        h1: 'Gyansai Maths Aptitude & Scholarship Test (GMAT)',
        subtitle:
          'Evaluate your mathematical readiness for Class 11 IIT-JEE & MHT-CET and qualify for merit-based tuition scholarships at Gyansai Maths IIT Center, New Usmanpura.',
        heroImage: ASSETS.toppers,
        defaultClass: 'Class 10 (SSC / CBSE)',
        defaultExam: 'JEE + MHT-CET + Boards',
        sourceKey: 'landing-scholarship',
        dateLabel: 'Upcoming Scholarship Test Date',
        dateField: 'scholarship_exam_date',
        courseSummary:
          'Before each new academic cycle, Gyansai Maths IIT Center conducts the Gyansai Maths Aptitude & Scholarship Test (GMAT) at our New Usmanpura campus. The diagnostic paper helps students and parents gauge readiness for Class 11–12 Mathematics, IIT-JEE, and MHT-CET while rewarding strong conceptual reasoning with merit-based fee scholarships.',
        targetStudents: [
          'Class 10 students (SSC, CBSE, or ICSE) moving into Class 11 Science (2027–28)',
          'Students in Classes 8 & 9 wishing to benchmark Olympiad & Foundation readiness',
          'Families looking for honest academic counselling before selecting a coaching batch',
        ],
        syllabusFocus: [
          'Class 9 & 10 Algebra: Linear & Quadratic Equations, Arithmetic Progression',
          'Geometry: Triangles, Circles, Similarity & Coordinate Basics',
          'Trigonometry & Mensuration fundamentals',
          'Quantitative & Logical Reasoning puzzles',
        ],
        highlights: [
          'Offline campus examination in a calm, exam-like environment at New Usmanpura',
          'Personal diagnostic feedback report discussing strengths and weak areas',
          'One-on-one counselling slot with Prof. Taterao Kendre (KT Sir)',
          'Merit-based tuition scholarship eligibility for Two-Year Integrated batches',
          'No obligation to enrol before reviewing your child’s test evaluation',
        ],
        resultCategories: ['IIT-JEE', 'MHT-CET', 'Board Exams'],
        faqs: [
          {
            question: 'When is the next GMAT scholarship examination held?',
            answer:
              'Please check the date banner on this page or call +91 9970603939 / submit the quick enquiry form for the latest confirmed 2027–28 exam schedule.',
          },
          {
            question: 'What documents should students bring on exam day?',
            answer:
              'Students should carry their school ID card and a blue or black ballpoint pen. Reporting opens 30 minutes prior to the test slot.',
          },
          {
            question: 'How do I register for the scholarship test?',
            answer:
              'Submit the quick enquiry form on this page or call our admissions desk. Our team will confirm your seat, reporting time, and hall instructions.',
          },
        ],
        relatedLinks: [
          { label: 'All Exam Notices & Online Portal', to: '/exams' },
          { label: '11th Maths Classes', to: '/11th-maths-classes' },
          { label: 'Admission Application Form', to: '/admission' },
          { label: 'Contact Campus Desk', to: '/contact' },
        ],
      }}
    />
  );
}
