import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Users,
} from 'lucide-react';
import { APPROACH_STEPS, ASSETS, DEFAULT_FAQS, WHY_CHOOSE_ITEMS } from '../data/gyansaiData';
import { useSite } from '../context/SiteContext';
import { SafeImage } from '../components/SafeImage';
import { DualTitle } from '../components/SectionHeading';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  buildFaqSchema,
  buildFounderPersonSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  getConfiguredPostalCode,
  getFormattedAddress,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsSearchUrl,
  PROGRAMME_OVERVIEW_ROWS,
  usePageSeo,
} from '../seo/seoUtils';
import { trackEvent } from '../utils/analytics';

const HOMEPAGE_SEO_TITLE = 'Maths Classes in Chhatrapati Sambhajinagar | Gyansai';
const HOMEPAGE_SEO_DESC =
  'Class 11th and 12th Maths coaching by KT Sir in Chhatrapati Sambhajinagar for JEE Main, JEE Advanced, MHT-CET and Board Exams. Enquire about 2027 admissions.';

const EXAM_TRACKS = [
  {
    title: 'JEE Main & Advanced',
    kicker: 'IITs · NITs · IIITs',
    description:
      'First-principles Algebra, Calculus, Coordinate Geometry, Vectors & Trigonometry with Level 1–3 DPPs and CBT mock analysis.',
    to: '/jee-maths-coaching',
    accent: 'bg-[#1F386B]',
  },
  {
    title: 'MHT-CET Mathematics',
    kicker: '100 / 200 Marks · Zero Negative',
    description:
      'HSC textbook mastery paired with 25+ timed 90-minute speed drills designed for COEP, VJTI, PICT & SPIT aspirants.',
    to: '/mht-cet-maths-coaching',
    accent: 'bg-[#142A58]',
  },
  {
    title: 'HSC & CBSE Board Exams',
    kicker: 'Class 11th & 12th Science',
    description:
      'Structured theorem proofs, step-by-step descriptive writing practice, and chapterwise Board question banks.',
    to: '/12th-maths-classes',
    accent: 'bg-[#AA2451]',
  },
  {
    title: 'Foundation & Engg. Maths',
    kicker: 'Classes 8–10 · DBATU M1–M3',
    description:
      'Early Olympiad fluency for school students and semester-wise Engineering Mathematics (M1, M2, M3) for undergraduates.',
    to: '/courses',
    accent: 'bg-[#1F386B]',
  },
];

export function HomePage() {
  const { site, results, gallery, testimonials } = useSite();
  const [resultFilter, setResultFilter] = useState<string>('All');

  const postalCode = getConfiguredPostalCode(site);
  const formattedAddress = getFormattedAddress(site);
  const waDigits = (site.whatsapp || site.phone || '').replace(/\D/g, '');
  const waMessage = `Hello ${site.institute_name}, I would like to enquire about 2027–28 Class 11th / 12th Maths admissions.`;
  const hasReviewUrl =
    Boolean(site.google_review_url) && /^https:\/\//i.test((site.google_review_url || '').trim());
  const socialLinks = [
    { label: 'Instagram', url: site.instagram_url },
    { label: 'YouTube', url: site.youtube_url },
    { label: 'Facebook', url: site.facebook_url },
  ].filter((s) => s.url && /^https?:\/\//i.test(s.url.trim()));

  usePageSeo({
    title: HOMEPAGE_SEO_TITLE,
    description: HOMEPAGE_SEO_DESC,
    path: '/',
    jsonLd: [
      buildOrganizationSchema(site),
      buildLocalBusinessSchema(site),
      buildWebSiteSchema(site),
      buildFounderPersonSchema(site),
      buildFaqSchema(DEFAULT_FAQS),
    ],
  });

  const resultCategories = ['All', ...Array.from(new Set(results.map((r) => r.category)))];
  const filteredResults =
    resultFilter === 'All' ? results : results.filter((r) => r.category === resultFilter);

  const mapQuery = encodeURIComponent(
    site.map_query ||
      `Sant Eknath Rang Mandir, New Usmanpura, Chhatrapati Sambhajinagar, Maharashtra ${postalCode}`
  );

  const batch11Date = (site.batch_start_date_11th || '').trim();
  const batch12Date = (site.batch_start_date_12th || '').trim();
  const scholarshipDate = (site.scholarship_exam_date || '').trim();

  return (
    <>
      {/* 1. Navigation & branding rendered by Layout */}

      {/* 2. Admissions 2027–28 Hero Section */}
      <section className="relative overflow-hidden bg-[#13254B] text-white">
        <div className="relative flex min-h-[480px] items-center sm:min-h-[540px] lg:min-h-[580px]">
          <SafeImage
            src={ASSETS.hero}
            alt="Gyansai Maths IIT Center classroom lecture by KT Sir in New Usmanpura, Chhatrapati Sambhajinagar"
            width={1376}
            height={768}
            eager
            className="absolute inset-0 h-full w-full opacity-35"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(19,37,75,0.96) 0%, rgba(20,42,88,0.88) 55%, rgba(19,37,75,0.52) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="shell relative z-10 w-full py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-md border border-[#FFBE1B]/40 bg-[#FFBE1B]/12 px-3 py-1 text-xs font-bold tracking-wide text-[#FFBE1B]">
                <span>Admissions 2027–28 Open</span>
                <span aria-hidden="true">·</span>
                <span>Est. 2009</span>
              </p>
              <h1 className="display-face mt-4 text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]">
                Class 11th &amp; 12th Maths Coaching in Chhatrapati Sambhajinagar
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/88 sm:text-lg">
                Personal guidance by <strong>Prof. Taterao Kendre (KT Sir)</strong> at New
                Usmanpura for <strong>JEE Main</strong>, <strong>JEE Advanced</strong>,{' '}
                <strong>MHT-CET</strong>, and <strong>HSC / CBSE Board Exams</strong> — small
                batches, daily practice papers, and disciplined weekly testing.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/admission"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#AA2451] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#8E1C42]"
                >
                  <span>Enquire for 2027–28</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${site.phone.replace(/\s+/g, '')}`}
                  onClick={() => trackEvent('phone_click', { cta_location: 'homepage_hero' })}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#FFBE1B]" aria-hidden="true" />
                  <span className="font-mono-num">{site.phone}</span>
                </a>
                {waDigits && (
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(waMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { cta_location: 'homepage_hero' })}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5b]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              <div className="mt-8 grid max-w-2xl grid-cols-2 gap-4 border-t border-white/15 pt-5 text-xs sm:grid-cols-3 sm:text-sm">
                <div>
                  <p className="font-mono-num text-lg font-extrabold text-[#FFBE1B] sm:text-xl">
                    Since 2009
                  </p>
                  <p className="text-white/75">New Usmanpura Campus</p>
                </div>
                <div>
                  <p className="font-mono-num text-lg font-extrabold text-[#FFBE1B] sm:text-xl">
                    {site.stat_selections_value || '1,450+'}
                  </p>
                  <p className="text-white/75">Engineering &amp; NDA Selections</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono-num text-lg font-extrabold text-[#FFBE1B] sm:text-xl">
                    KT Sir
                  </p>
                  <p className="text-white/75">Direct Personal Guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Class 11th and 12th Admission Options */}
      <section className="shell py-12 sm:py-16">
        <DualTitle
          lead="Admissions 2027–28:"
          accent="Class 11th & 12th"
          subtitle="Choose the dedicated Mathematics track in Chhatrapati Sambhajinagar aligned with your academic year."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="surface surface-hover flex flex-col justify-between overflow-hidden border-t-4 border-t-[#1F386B] p-6 sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#AA2451]">
                Class 10 Moving to Class 11
              </p>
              <h2 className="display-face mt-2 text-2xl font-bold text-[#1F386B]">
                Class 11th Maths Classes (2027–28)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Build conceptual depth across Algebra, Trigonometry, Coordinate Geometry, and
                Calculus for HSC/CBSE Boards, JEE Main, JEE Advanced, and MHT-CET from day one.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#F5F7FB] px-3 py-1.5 text-xs font-medium text-[#1F386B]">
                <Calendar className="h-3.5 w-3.5 text-[#AA2451]" aria-hidden="true" />
                <span>
                  Batch Start: <strong>{batch11Date || 'Contact office for confirmed date'}</strong>
                </span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/11th-maths-classes"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1F386B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#13254B]"
              >
                <span>View 11th Programme</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admission"
                className="inline-flex items-center rounded-lg border border-[#AA2451]/30 px-4 py-2.5 text-sm font-semibold text-[#AA2451] hover:bg-[#AA2451]/5"
              >
                Apply Online
              </Link>
            </div>
          </article>

          <article className="surface surface-hover flex flex-col justify-between overflow-hidden border-t-4 border-t-[#AA2451] p-6 sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#AA2451]">
                Class 11 Moving to Class 12
              </p>
              <h2 className="display-face mt-2 text-2xl font-bold text-[#1F386B]">
                Class 12th Maths Classes (2027–28)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Dual-track preparation covering Calculus, Vectors, 3D Geometry, Matrices, and Board
                theorem writing alongside timed JEE Main &amp; MHT-CET speed assessments.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#F5F7FB] px-3 py-1.5 text-xs font-medium text-[#1F386B]">
                <Calendar className="h-3.5 w-3.5 text-[#AA2451]" aria-hidden="true" />
                <span>
                  Batch Start: <strong>{batch12Date || 'Contact office for confirmed date'}</strong>
                </span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/12th-maths-classes"
                className="inline-flex items-center gap-2 rounded-lg bg-[#AA2451] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#8E1C42]"
              >
                <span>View 12th Programme</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admission"
                className="inline-flex items-center rounded-lg border border-[#1F386B]/25 px-4 py-2.5 text-sm font-semibold text-[#1F386B] hover:bg-slate-50"
              >
                Apply Online
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 4. JEE Main, JEE Advanced, MHT-CET and Board Preparation */}
      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="shell">
          <DualTitle
            lead="JEE, MHT-CET &"
            accent="Board Preparation"
            subtitle="Dedicated Mathematics coaching in Usmanpura, Chhatrapati Sambhajinagar (Aurangabad) across every major engineering entrance and board examination."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXAM_TRACKS.map((track) => (
              <Link
                key={track.title}
                to={track.to}
                className="surface surface-hover group flex flex-col overflow-hidden"
              >
                <div className={`px-5 py-3 text-white ${track.accent}`}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFBE1B]">
                    {track.kicker}
                  </p>
                  <h3 className="display-face mt-1 text-lg font-bold text-white">{track.title}</h3>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs leading-relaxed text-slate-600">{track.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1F386B] group-hover:text-[#AA2451]">
                    <span>Explore Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Programme Overview Table */}
          <div className="surface mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#1F386B] text-xs font-semibold uppercase tracking-wide text-white">
                <tr>
                  <th className="px-5 py-3.5">Programme</th>
                  <th className="px-5 py-3.5">Class / Level</th>
                  <th className="px-5 py-3.5">Target Examinations</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5">Schedule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {PROGRAMME_OVERVIEW_ROWS.map((row) => (
                  <tr key={row.slug} className="transition hover:bg-[#F5F7FB]">
                    <td className="px-5 py-3 font-semibold text-[#1F386B]">
                      <Link
                        to={`/courses/${row.slug}`}
                        className="hover:text-[#AA2451] hover:underline"
                      >
                        {row.programme}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-slate-700">{row.classes}</td>
                    <td className="px-5 py-3 text-slate-600">{row.exams}</td>
                    <td className="font-mono-num whitespace-nowrap px-5 py-3 text-slate-700">
                      {row.duration}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{row.schedule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. About KT Sir */}
      <section className="shell py-14 sm:py-20">
        <div className="surface-elevated grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-xl bg-slate-100">
            <SafeImage
              src={ASSETS.mentoring}
              alt="Prof. Taterao Kendre (KT Sir) mentoring Mathematics students at Gyansai Maths IIT Center"
              width={1200}
              height={800}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#AA2451]">
              Founder &amp; Chief Mathematics Mentor · Since 2009
            </p>
            <h2 className="display-face mt-2 text-2xl font-bold text-[#1F386B] sm:text-3xl">
              About {site.founder_name || 'Prof. Taterao Kendre (KT Sir)'}
            </h2>
            <div className="section-rule mt-3" aria-hidden="true" />
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
              {site.about_intro}
            </p>
            <blockquote className="mt-4 border-l-4 border-[#FFBE1B] bg-[#F5F7FB] px-4 py-3 text-sm italic text-slate-700">
              “{site.founder_message}”
            </blockquote>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/faculty"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1F386B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#13254B]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Meet KT Sir &amp; Faculty</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#1F386B] hover:bg-slate-50"
              >
                <span>About Our Institute</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Teaching Methodology */}
      <section className="bg-[#1F386B] py-14 text-white sm:py-20">
        <div className="shell">
          <div className="text-center">
            <h2 className="display-face text-2xl font-bold text-white sm:text-4xl">
              Our Teaching <span className="text-[#FFBE1B]">Methodology</span>
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-white/80">
              Consistent classroom discipline that turns Mathematics into a student’s highest-scoring
              subject across JEE Main, JEE Advanced, MHT-CET, and Board Exams.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-white/15 bg-white/8 p-5"
              >
                <span className="font-mono-num text-xs font-bold text-[#FFBE1B]">
                  STEP {step.step}
                </span>
                <h3 className="display-face mt-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.slice(0, 4).map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-2.5 rounded-lg bg-white/6 p-4 text-xs text-white/85"
              >
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBE1B]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-white/75">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Verified Student Results */}
      {site.show_results_section !== false && (
        <section className="bg-[#F5F7FB] py-14 sm:py-20">
          <div className="shell">
            <DualTitle
              lead="Verified"
              accent="Student Results"
              subtitle="Historical JEE Main, JEE Advanced, MHT-CET, Board, BITSAT, and NDA achievements published with student consent."
            />

            <div
              role="tablist"
              aria-label="Filter achievers by exam"
              className="mt-7 flex flex-wrap items-center justify-center gap-2"
            >
              {resultCategories.map((cat) => {
                const active = resultFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setResultFilter(cat)}
                    className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#AA2451] text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-[#1F386B] hover:border-[#AA2451]/45'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredResults.slice(0, 6).map((res) => (
                <article key={res.id} className="surface surface-hover flex flex-col overflow-hidden">
                  <div className="flex items-center justify-between bg-[#1F386B] px-5 py-3.5 text-white">
                    <span className="text-xs font-medium text-white/80">
                      {res.category} · {res.academic_year}
                    </span>
                    <span className="font-mono-num text-lg font-bold text-[#FFBE1B]">
                      {res.score}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display-face text-xl font-bold text-[#1F386B]">
                      {res.student_name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {res.achievement_title}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">{res.class_level}</p>
                    {res.college_admitted && (
                      <p className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-semibold text-[#AA2451]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{res.college_admitted}</span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/results"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1F386B]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1F386B] transition hover:bg-slate-50"
              >
                <span>View Complete Verified Results</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 8. Classroom Photographs */}
      <section className="shell py-14 sm:py-20">
        <DualTitle
          lead="Inside Our"
          accent="Classrooms"
          subtitle="Real classroom lectures, doubt-clearing desk, study hall, and student felicitation moments at New Usmanpura."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.slice(0, 6).map((item) => (
            <figure key={item.id} className="surface overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={item.file_url}
                  alt={`${item.title} — ${item.caption || 'Gyansai Maths IIT Center, New Usmanpura'}`}
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
              <figcaption className="p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#AA2451]">
                  {item.album}
                </p>
                <p className="display-face mt-1 text-base font-bold text-[#1F386B]">{item.title}</p>
                {item.caption && (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.caption}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-7 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F386B] hover:text-[#AA2451]"
          >
            <span>Open Full Campus Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 9. Scholarship Examination */}
      <section className="bg-[#142A58] py-12 text-white sm:py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FFBE1B]">
              GMAT · Admission cum Scholarship Examination
            </p>
            <h2 className="display-face mt-2 text-2xl font-bold text-white sm:text-3xl">
              Gyansai Maths Aptitude &amp; Scholarship Test
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/85">
              For Class 10 students moving into Class 11 Science (2027–28). Benchmark your
              mathematical readiness and qualify for merit-based tuition scholarships on IIT-JEE
              &amp; MHT-CET batches.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#FFBE1B]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>
                Upcoming Exam Date:{' '}
                {scholarshipDate || 'Contact campus office for confirmed schedule'}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/scholarship-test"
              className="inline-flex items-center gap-2 rounded-lg bg-[#AA2451] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#8E1C42]"
            >
              <span>Scholarship Test Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={site.exam_portal_url || 'https://gyansaipp.vercel.app/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <FileSpreadsheet className="h-4 w-4 text-[#FFBE1B]" aria-hidden="true" />
              <span>Online e-Exam Portal</span>
            </a>
          </div>
        </div>
      </section>

      {/* 10. Student and Parent Testimonials */}
      <section className="shell py-14 sm:py-20">
        <DualTitle
          lead="Student & Parent"
          accent="Testimonials"
          subtitle="Reflections from families who studied at Gyansai Maths IIT Center, Chhatrapati Sambhajinagar."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {testimonials.slice(0, 4).map((t) => (
            <article key={t.id} className="surface flex flex-col justify-between p-6">
              <div>
                <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                {t.outcome && (
                  <p className="mt-3 text-xs font-semibold text-[#AA2451]">{t.outcome}</p>
                )}
              </div>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="display-face text-base font-bold text-[#1F386B]">{t.display_name}</p>
                <p className="text-xs text-slate-500">{t.role_or_class}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-7 text-center">
          <Link
            to="/testimonials"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F386B] hover:text-[#AA2451]"
          >
            <span>Read more student &amp; parent feedback</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="shell">
          <DualTitle
            lead="Frequently"
            accent="Asked Questions"
            subtitle="Clear answers about 2027–28 admissions, Class 11–12 Maths coaching, JEE, MHT-CET, and GMAT scholarship tests."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {DEFAULT_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="surface group p-5 transition hover:border-[#1F386B]/35"
              >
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

      {/* 12. Quick Admission Enquiry */}
      <section id="quick-enquiry" className="shell py-14 sm:py-20">
        <div className="surface-elevated mx-auto max-w-3xl border-t-4 border-t-[#AA2451] p-6 sm:p-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#AA2451]">
              Admissions 2027–28
            </p>
            <h2 className="display-face mt-1.5 text-2xl font-bold text-[#1F386B] sm:text-3xl">
              Quick Admission <span className="text-[#AA2451]">Enquiry</span>
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              Share your class and target exam to receive batch timings, counselling slots, and
              scholarship test updates directly from our admissions desk.
            </p>
          </div>
          <div className="mt-6">
            <EnquiryForm
              source="homepage-quick-enquiry"
              submitLabel="Submit Quick Enquiry"
              quick
            />
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            Ready to submit complete student details?{' '}
            <Link to="/admission" className="font-semibold text-[#1F386B] underline">
              Open Full Admission Form
            </Link>
          </p>
        </div>
      </section>

      {/* 13. Google Maps and Contact Details */}
      {site.show_location_section !== false && (
        <section className="bg-[#F5F7FB] py-14 sm:py-20">
          <div className="shell grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="surface flex flex-col justify-between p-6 sm:p-8">
              <div>
                <h2 className="display-face text-2xl font-bold text-[#1F386B]">
                  Visit Our <span className="text-[#AA2451]">Campus &amp; Contact</span>
                </h2>
                <div className="section-rule mt-2.5" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-[#1F386B]">{site.institute_name}</p>

                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                    <span>{formattedAddress}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                    <span>
                      Nearby landmarks: <strong>Sant Eknath Rang Mandir</strong>,{' '}
                      <strong>Laptop Bazar</strong>, <strong>New Usmanpura</strong>
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5 font-mono-num">
                    <Phone className="h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-x-2">
                      <a
                        href={`tel:${site.phone.replace(/\s+/g, '')}`}
                        onClick={() =>
                          trackEvent('phone_click', { cta_location: 'homepage_contact' })
                        }
                        className="font-semibold text-[#1F386B] hover:underline"
                      >
                        {site.phone}
                      </a>
                      {site.secondary_phone && (
                        <>
                          <span>·</span>
                          <a
                            href={`tel:${site.secondary_phone.replace(/\s+/g, '')}`}
                            onClick={() =>
                              trackEvent('phone_click', { cta_location: 'homepage_contact_secondary' })
                            }
                            className="font-semibold text-[#1F386B] hover:underline"
                          >
                            {site.secondary_phone}
                          </a>
                        </>
                      )}
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#AA2451]" aria-hidden="true" />
                    <span>{site.office_hours}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getGoogleMapsDirectionsUrl(site.map_query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#AA2451] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#8E1C42]"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={getGoogleMapsSearchUrl(site.map_query, site.google_maps_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F386B]/25 bg-white px-4 py-2.5 text-xs font-bold text-[#1F386B] transition hover:bg-slate-50"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#AA2451]" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  {hasReviewUrl && (
                    <a
                      href={site.google_review_url!.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFBE1B] bg-[#FFBE1B]/20 px-4 py-2.5 text-xs font-bold text-[#1F386B] transition hover:bg-[#FFBE1B]/35"
                    >
                      <Star className="h-3.5 w-3.5 text-[#9a6e00]" aria-hidden="true" />
                      <span>Review Us on Google</span>
                    </a>
                  )}
                </div>

                {socialLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 text-xs">
                    <span className="font-semibold text-slate-500">Connect:</span>
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.url!.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1F386B] hover:text-[#AA2451] hover:underline"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="surface min-h-[320px] overflow-hidden bg-slate-100">
              <iframe
                title="Gyansai Maths IIT Center New Usmanpura Google Map"
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}

      {/* 14. Professional footer rendered by Layout (without any Admin Console link) */}
    </>
  );
}
